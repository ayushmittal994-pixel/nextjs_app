"use server";

import db from "@/config/db";
import { revalidatePath } from "next/cache"; // 👈 ADD THIS

export const createHospitalAction = async (formData) => {
  try {
    const hospital_name = formData.get("hospital_name");
    const city = formData.get("city");
    const state = formData.get("state");
    const department = formData.get("department");
    const established_year = formData.get("established_year");

    await db.execute(
      `INSERT INTO hospitals (hospital_name, city, state, department, established_year)
       VALUES (?, ?, ?, ?, ?)`,
      [hospital_name, city, state, department, established_year]
    );

    // 🔥 THIS IS THE FIX
    revalidatePath("/hospitals/new");

    return {
      success: true,
      message: "Hospital added successfully ✅",
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Error adding hospital ❌",
    };
  }
};