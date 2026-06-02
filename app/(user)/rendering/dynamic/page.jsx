import db from "@/config/db";
import { cache } from "react";
const DynamicPage = async () => {
  const doctors = await getAllDoctors();
  return (
    <>
      <h1>Total Doctors : {doctors.length}</h1>
      <DoctorLists doctors={doctors} />
    </>
  );
};
export default DynamicPage;

export const DoctorLists = async ({doctors}) => {
  return (
    <>
      <ul>
        {doctors.map((doctor) => {
          return (
            <li key={doctor.id}>
              {doctor.name} - {doctor.specialization}
            </li>
          );
        })}
      </ul>
    </>
  );
};

const getAllDoctors = cache(async () => {
  const [doctors] = await db.execute("select * from doctor");
  console.log("fetching doctors!!");
  return doctors;
});
// import db from "@/config/db";
// const DynamicPage = async () => {
//   const [doctors] = await db.execute("select * from doctor");
//   console.log("fetching doctors");
//   return (
//     <>
//       <h1>Total Doctors : {doctors.length}</h1>
//       <ul>
//         {doctors.map((curElem, index) => {
//           return (
//             <li key={curElem.id}>
//               {curElem.name} - {curElem.specialization}
//             </li>
//           );
//         })}
//       </ul>
//     </>
//   );
// };

// export default DynamicPage;
