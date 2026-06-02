import { useSearchParams } from "next/navigation";

const ProductList = () => {
  const searchParam = useSearchParams;
  console.log("Inside:", searchParam);

  return (
    <>
      <h1>Client</h1>
    </>
  );
};

export default ProductList;
