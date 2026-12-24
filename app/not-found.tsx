import Link from "next/link";
export default function Missing() {
  return (
    <main id="main" style={{ padding: "15vw 8vw" }}>
      <small>404 / Formfolk</small>
      <h1>That page isn’t here.</h1>
      <Link className="btn" href="/">
        Browse all 12 demos →
      </Link>
    </main>
  );
}
