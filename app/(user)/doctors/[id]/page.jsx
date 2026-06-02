import db from "@/config/db";

export async function generateStaticParams() {
  const [doctors] = await db.execute("select id from doctor");

  return doctors.map((doc) => ({
    id: doc.id.toString(),
  }));
}
const DoctorPage = async ({ params }) => {
  const { id } = await params;
    console.log(id);
    
  const doctorId = Number(id);

  if (!doctorId) {
    return <h1>Invalid Doctor ID</h1>;
  }

  const [doctor] = await db.execute(
    "SELECT * FROM doctor WHERE id = ?",
    [doctorId]
  );

  const data = doctor?.[0];

  if (!data) {
    return <h1>Doctor not found</h1>;
  }

  return (
    <>
      <h1>Doctor Details</h1>
      <h2>{data.name}</h2>
      <h3>{data.specialization}</h3>
    </>
  );
};

export default DoctorPage;

//   const { id } = await params;
//   const doctorId = Number(id);
//   console.log(("Params:", doctorId));

//   if (!doctorId) {
//     return <h1>Invalid Doctor ID</h1>;
//   }

//   const [doctor] = await db.execute("SELECT * FROM doctor WHERE id = ?", [
//     doctorId,
//   ]);
//   // ? means placeholder (safe query)
//   const data = doctor?.[0];
