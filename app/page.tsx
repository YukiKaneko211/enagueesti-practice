import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Home</h1>
      <ul>
        <Link href="/1Tere">
          <li>1. Tere</li>
        </Link>
        <Link href="/2Maad-ja-Keeled">
          <li>2. Maad ja Keeled</li>
        </Link>
        <Link href="/3Kus-Sa-Elad">
          <li>3. Kus Sa Elad?</li>
        </Link>
        <Link href="/4Uks-ja-Mitu">
          <li>4. Üks ja Mitu</li>
        </Link>
        <Link href="/5Kuhu-Sa-Lahed">
          <li>5. Kuhu Sa Lähed?</li>
        </Link>
      </ul>
    </div>
  );
}
