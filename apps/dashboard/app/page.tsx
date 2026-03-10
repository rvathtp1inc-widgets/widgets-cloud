import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Widgets Cloud</h1>
      <p>Control plane for translator hubs.</p>
      <ul>
        <li>
          <Link href="/login">Login</Link>
        </li>
        <li>
          <Link href="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link href="/devices">Devices</Link>
        </li>
      </ul>
    </main>
  );
}