const DatafetchServer = async (props) => {
  const searchParams = await props.searchParams;
  //we used searchParms here bcz it provide query String ?
  const userName = searchParams.name;
  const res = await fetch(`https://api.genderize.io?name=${userName}`);
  const data = await res.json();
  console.log(data);

  return (
    <>
      <h1>data Fetching - {data.name}</h1>
    </>
  );
};

export default DatafetchServer;
