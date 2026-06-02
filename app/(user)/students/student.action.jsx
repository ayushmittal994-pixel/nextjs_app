"use server";

import db from "@/config/db";

export async function submitstudent(prevdata, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const age = formData.get("age");
  const city = formData.get("city");

  if (!name || !email || !age || !city) {
    return {
      success: false,
      message: "All fields required",
    };
  }
  try {
    await new Promise((res) => setTimeout(res, 500));
    await db.execute(
      "insert into students(name,email,age,city) VALUES (?,?,?,?)",
      [name, email, age, city],
    );
    return {
      success: true,
      message: "Added Successfully 🚀 ",
    };
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
