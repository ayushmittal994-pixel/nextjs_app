import "../globals.css";
("use client");
const ClientComp = () => {
  return (
    <>
      <button
        className="bg-amber-400 p-4 m-2 rounded-2xl"
        onClick={() => alert("Hii")}
      >
        Click me
      </button>
    </>
  );
};
export default Home;
