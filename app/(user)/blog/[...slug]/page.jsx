const Blog = ({ params }) => {
  const slug = params.slug;

  console.log(slug);

  return (
    <>
      <h1>Blog</h1>
      <h1>{Array.isArray(slug) ? slug.join(" / ") : slug}</h1>
    </>
  );
};

export default Blog;

//  Catch-all Segment in Next.js means:

// One route can catch multiple URL parts.

// Normally dynamic route catches one part:
