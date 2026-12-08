import mongoose from "mongoose";

// A malformed id is a missing record (404), not a server error.
export const validateId = (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: "Not found" });
  }
  next();
};
