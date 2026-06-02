import Navigation from "../components/Navigation";
import "../globals.css";
export default function RootLayout({ children }) {
  //layout.js takes page.js as children because Next.js automatically wraps pages inside layouts.

  return (
    <html>
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}

// {
//   /* <p>Hello</p> // Add common UI here (Navbar, Sidebar, Footer) that should appear on every route. */
// }
// // Route Groups in Next.js are used to organize routes into folders without changing the URL structure. to group route use (name of folder)
