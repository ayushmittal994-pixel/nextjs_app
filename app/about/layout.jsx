export default function Aboutlayout({ children }) {
  //layout.js takes page.js as children because Next.js automatically wraps pages inside layouts.
  return (
    <html>
      <body>
        <h1>Hello About Layout</h1>
        {children}
      </body>
    </html>
  );
}
