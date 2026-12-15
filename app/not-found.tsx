import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="page-title">Missing page</h1>
      <p className="lede">
        That address is not on the index.{" "}
        <Link href="/">Return home</Link>.
      </p>
    </>
  );
}
