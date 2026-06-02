const SinglePagePosts = async (props) => {
  const user = await props.params;
  console.log(user);


  return (
    <>
      <h1>user = {user.username} : Post = {user.postId}</h1>
    </>
  );
};

export default SinglePagePosts;
