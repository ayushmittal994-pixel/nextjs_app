"use server";

import db from "@/config/db";
import { redirect } from "next/navigation";

export async function submitContact(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!name || !email || !message) {
    return {
      success: false,
      message: "All fields required",
    };
  }

  try {
    await db.execute(
      "INSERT INTO contact(name,email,message) VALUES (?,?,?)",
      [name, email, message]
    );

  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
  redirect("/");
}

// "use server";

// import db from "@/config/db";

// export async function submitContact(
//   prevState,
//   formData
// ) {
//   const name = formData.get("name");
//   const email = formData.get("email");
//   const message = formData.get("message");

//   if (!name || !email || !message) {
//     return {
//       success: false,
//       message: "All fields required",
//     };
//   }

//   try {
//     await db.execute(
//       "INSERT INTO contact(name,email,message) VALUES (?,?,?)",
//       [name, email, message]
//     );

//     return {
//       success: true,
//       message: "Message sent successfully 🚀",
//     };

//   } catch (error) {
//     return {
//       success: false,
//       message: "Something went wrong",
//     };
//   }
// }