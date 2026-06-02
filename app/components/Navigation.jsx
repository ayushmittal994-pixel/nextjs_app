import Link from "next/link";
import "../CSS/Navigation.css";
export default function Navigation() {
  return (
    <>
      <div className="main-div">
        <div className="title-div">
          <h1>Hello</h1>
        </div>
        <div className="options">
          <li className="items">
            <Link href="/">Home</Link>
          </li>
          <li className="items">
            <Link href="/contact">Contact</Link>
          </li>
          <li className="items">
            <Link href="/about">About</Link>
          </li>
          <li className="items">
            <Link href="/service">Service</Link>
          </li>
        </div>
      </div>
    </>
  );
}
