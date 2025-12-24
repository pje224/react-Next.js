import Link from "next/link";

export default function Header() {
  return (
    <header className="p-5 border-b border-gray-300">
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link href="/">HOME</Link>
        <Link href="/productpage">PRODUCT</Link>
        <Link href="/cart">CART</Link>
        <Link href="/about">ABOUT</Link>
        <Link href="/login">LOGIN</Link>
      </nav>
    </header>
  );
}
