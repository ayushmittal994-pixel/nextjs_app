import { submitContact } from "./contact.action";

const Contact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100 px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Contact Us
        </h1>

        <p className="text-center text-gray-900 mb-6">
          We would love to hear from you 💬
        </p>

        <form action={submitContact} className="space-y-5">
          <div>
            <label className="text-sm text-gray-900 mb-1 block">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-900 mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-900 mb-1 block">Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-xl transition shadow-md"
          >
            {" "}
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

// "use client";
// import { useActionState } from "react";
// import { submitContact } from "./contact.action";

// const Contact = () => {
//   const [state, formAction, isPending] = useActionState(submitContact, null);
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100 px-4">
//       <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
//           Contact Us
//         </h1>

//         <p className="text-center text-gray-900 mb-6">
//           We would love to hear from you 💬
//         </p>

//         <form action={formAction} className="space-y-5">
//           <div>
//             <label className="text-sm text-gray-900 mb-1 block">Name</label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Enter your name"
//               className="w-full px-4 py-3 border text-gray-900 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm text-gray-900 mb-1 block">Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email"
//               className="w-full px-4 py-3 border text-gray-900 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm text-gray-900 mb-1 block">Message</label>
//             <textarea
//               name="message"
//               placeholder="Write your message..."
//               rows="4"
//               className="w-full px-4 py-3 border border-gray-300 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
//             />
//           </div>
//           <Button />
//         </form>
//         {state?.message && (
//           <p
//             className={`mt-4 text-center font-medium ${
//               state.success
//                 ? "text-white bg-green-400 p-3 rounded-2xl"
//                 : " text-red-600"
//             }`}
//           >
//             {state.message}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export const Button = ({ isPending }) => {
//   return (
//     <button
//       disabled={isPending}
//       type="submit"
//       className="w-full bg-blue-500 hover:bg-blue-600 active:scale-[0.98] text-white font-medium py-3 rounded-xl transition shadow-md"
//     >
//       {isPending ? <span>Sending...</span> : <span>Send Message</span>}
//     </button>
//   );
// };
// export default Contact;

// import { submitContact } from "./contact.action";

// const Contact = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100 px-4">
//       <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
//           Contact Us
//         </h1>

//         <p className="text-center text-gray-900 mb-6">
//           We would love to hear from you 💬
//         </p>

//         <form action={submitContact} className="space-y-5">
//           <div>
//             <label className="text-sm text-gray-900 mb-1 block">Name</label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Enter your name"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm text-gray-900 mb-1 block">Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//             />
//           </div>

//           <div>
//             <label className="text-sm text-gray-900 mb-1 block">Message</label>
//             <textarea
//               name="message"
//               placeholder="Write your message..."
//               rows="4"
//               className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
//             />
//           </div>

//           <button
//             disabled={isPending}
//             type="submit"
//             className="w-full bg-blue-500 hover:bg-blue-600 active:scale-[0.98] text-white font-medium py-3 rounded-xl transition shadow-md"
//           >
//             {isPending ? <span>Sending...</span> : <span>Send Message</span>}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Contact;
