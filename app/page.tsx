import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Home</h1>
      <ul>
        <Link href="/1Tere">
          <li>1. Tere</li>
        </Link>
        <li>2</li>
        <li>3</li>
      </ul>
    </div>
  );
}
