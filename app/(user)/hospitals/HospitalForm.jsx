"use client";

import { useState } from "react";
import { createHospitalAction } from "./hospital.action";

export const HospitalForm = () => {
  const [message, setMessage] = useState("");

  const handleCreateHospital = async (formData) => {
    const res = await createHospitalAction(formData);

    setMessage(res?.message); // 👈 SHOW OUTPUT
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🏥 Add New Hospital
      </h2>

      <form
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 bg-black shadow p-6 rounded-xl"
        action={handleCreateHospital}
      >
        <input
          className="border p-2 rounded"
          type="text"
          name="hospital_name"
          placeholder="Hospital Name"
        />

        <input
          className="border p-2 rounded"
          type="text"
          name="city"
          placeholder="City"
        />

        <input
          className="border p-2 rounded"
          type="text"
          name="state"
          placeholder="State"
        />

        <input
          className="border p-2 rounded"
          type="text"
          name="department"
          placeholder="Department"
        />

        <input
          className="border p-2 rounded"
          type="number"
          name="established_year"
          placeholder="Established Year"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Add Hospital
        </button>
      </form>

      {/* 👇 SUCCESS MESSAGE */}
      {message && (
        <p className="mt-4 text-green-600 font-semibold">
          {message}
        </p>
      )}
    </div>
  );
};

export default HospitalForm;