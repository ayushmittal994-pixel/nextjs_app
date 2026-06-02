"use client";
import { submitstudent } from "../student.action";
import { useActionState, useEffect, useState } from "react";
const Add = () => {
  const [state, formAction, isPending] = useActionState(submitstudent, null);
  const [showMessage, setShowMessage] = useState(false);
  useEffect(() => {
    if (state?.message) {
      setShowMessage(true);
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [state]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100 px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Student Data
        </h1>

        <p className="text-center text-gray-900 mb-6">Enter your details 💬</p>

        <form action={formAction} className="space-y-5">
          <div>
            <label className="text-sm text-gray-900 mb-1 block">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-900 mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 text-gray-800 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <div>
            <label className="text-sm text-gray-900 mb-1 block">Age</label>
            <input
              type="text"
              name="age"
              placeholder="Enter your age"
              className="w-full px-4 py-3 border text-gray-800 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          <div>
            <label className="text-sm text-gray-900 mb-1 block">City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter your city"
              className="w-full px-4 py-3 border text-gray-800 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <button
            disabled={isPending}
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3  cursor-pointer rounded-xl transition shadow-md"
          >
            {isPending ? <span>Sending...</span> : <span>Send Data</span>}
          </button>
        </form>
        {showMessage && state?.message && (
          <p
            className={`mt-4 text-center font-medium ${
              state.success
                ? "text-white bg-green-400 p-3 rounded-2xl"
                : "text-white bg-red-400 p-3 rounded-2xl"
            }`}
          >
            {state.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Add;
