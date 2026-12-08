// Blocks an IP + email pair after repeated failed logins (in memory, resets on restart).
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map();

export const loginLimiter = (req, res, next) => {
  const key = `${req.ip}|${String(req.body?.email || "").toLowerCase().trim()}`;
  const now = Date.now();
  let entry = failures.get(key);
  if (entry && now - entry.start > WINDOW_MS) entry = undefined;

  if (entry && entry.count >= MAX_FAILURES) {
    return res.status(429).json({ message: "Too many failed attempts. Try again in 15 minutes." });
  }

  res.on("finish", () => {
    if (res.statusCode === 401) {
      if (failures.size > 10000) failures.clear();
      failures.set(key, { start: entry?.start ?? now, count: (entry?.count ?? 0) + 1 });
      entry = failures.get(key);
    } else if (res.statusCode === 200) {
      failures.delete(key);
    }
  });
  next();
};
