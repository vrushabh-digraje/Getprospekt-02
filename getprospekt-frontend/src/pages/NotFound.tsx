import { Link } from "react-router-dom";

export default function NotFound({ what = "page" }: { what?: string }) {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeContent: "center", textAlign: "center", padding: 24 }}>
      <h1>Sorry, that {what} was not found</h1>
      <p>It may have moved, or the link may be wrong.</p>
      <p>
        <Link to="/">Go to the homepage</Link> or <Link to="/resources">browse resources</Link>
      </p>
    </main>
  );
}
