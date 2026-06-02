import db from "@/config/db";

const Student = async ({ params }) => {
  const { id } = await params;
  const StudentID = Number(id);
  if (!StudentID || isNaN(StudentID)) {
    return <h1>No StudentID found!!</h1>;
  }
  const [rows] = await db.execute("select * from students where id = ?", [
    StudentID,
  ]);

  const data = rows?.[0];
  if (!data) {
    return <h1>No data found!! </h1>;
  }
  return (
    <>
      <h1>Student Details</h1>
      <h1>{data.name}</h1>
      <h1>{data.email}</h1>
      <h1>{data.age}</h1>
      <h1>{data.city}</h1>
    </>
  );
};

export default Student;

// import db from "@/config/db";

// const Student = async ({ params }) => {
//   const { id } = await params; // ✅ FIXED

//   const StudentID = Number(id);

//   if (!StudentID || isNaN(StudentID)) {
//     return <h1>Invalid Student ID</h1>;
//   }

//   const [rows] = await db.execute(
//     "SELECT * FROM students WHERE id = ?",
//     [StudentID]
//   );

//   const data = rows?.[0];

//   if (!data) {
//     return <h1>No record found !!</h1>;
//   }

//   return (
//     <>
//       <h1>Student Details</h1>
//       <h1>{data.name}</h1>
//       <h1>{data.email}</h1>
//       <h1>{data.age}</h1>
//       <h1>{data.city}</h1>
//     </>
//   );
// };

// export default Student;
