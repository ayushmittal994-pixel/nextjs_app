const Products = async ({ searchParams }) => {
  const searchParam = await searchParams;
//   console.log(query);


const category = searchParam?.category || 'all';
const sort = searchParam?.sort || 'default';
const page = searchParam?.page || '1';

  return (
    <>
      <h1>Search Params</h1>
      <h1>showing {category} , by sort {sort} , and page number {page}</h1>
    </>
  );
};

export default Products;
