// "use client";

// import react from "react";
// import { useFormStatus } from "react-dom";
// const RegisterPage = () => {
// const { pending, data, method, action } = useFormStatus();
//   return (
//     <div className="min-h-screen bg-gradient-to-r from-indigo-500  to-indigo-900">
//       REGISTER
//       <form action={action} className="flex flex-col gap-4">
//         <label htmlFor="email">Email:</label>
//         <input type="email" placeholder="email" />
//         <label htmlFor="password">Password:</label>
//         <input type="password" placeholder="password" />
//         <button type="submit" disabled={pending}>Register</button>
//       </form>
//     </div>
//   );
// };
// export default RegisterPage;
"use client";

import { registerUser } from "./actions";
import { useActionState, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TbPlayerTrackNext } from "react-icons/tb";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useRouter } from "next/navigation";

// import SubmitButton from "./SubmitButton";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [isShowPassword, setIsShowPassword] = useState<boolean>(true);
  const [state, formAction, pending] = useActionState(registerUser, null);

  const loginOptions = [
    {
      name: "User",
      id: "user",
      icon: "/user.png",
    },
    {
      name: "Admin",
      id: "admin",
      icon: "/admin.png",
    },
    {
      name: "Vendor",
      id: "vendor",
      icon: "/admin.png",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center text-white p-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="shadow-2xl w-full max-w-lg text-center bg-white/10 background-blur-sm rounded-2xl p-10 shadow-2xl border border-white/20"
            >
              <h4 className="text-4xl font-bold mb-4 text-blue-400">
                Welcome to MultiCart
              </h4>
              <motion.p
                className="text-gray-400 mb-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 1, ease: "easeIn" }}
              >
                Register quickly and securely to start shopping with us. We
                value your privacy and ensure your data is protected. Join us
                today and experience the best in online shopping!
              </motion.p>

              <div className="grid grid-cols-3 ">
                {loginOptions.map((option, index) => (
                  <motion.div
                    key={option.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center  justify-center margin-auto  mx-2 bg-white/5 hover:bg-white/20 rounded-lg cursor-pointer p-4 transition-colors duration-300 border-white/30 border-2"
                  >
                    <img src={"/user.png"} width={50} />
                    <p>{option.name}</p>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-end mt-4">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-500 text-white p-4 rounded-2xl flex items-center justify-center gap-2 "
                  onClick={() => setStep(2)}
                >
                  Next <TbPlayerTrackNext />
                </motion.button>
              </div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              className="w-full max-w-lg  bg-white/10 background-blur-sm rounded-2xl p-10 shadow-2xl border border-white/20"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 5, ease: "easeInOut" }}
            >
              <h4 className="text-center text-2xl text-blue-600 font-semibold mb-6">
                Create Your Account
              </h4>
              <form action={formAction} className="flex flex-col gap-4  ">
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  className="bg-white/10 border border-white/30 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
                />
                {state?.errors?.name && (
                  <p className="text-red-500 text-sm">{state.errors?.name}</p>
                )}
                <label>Email:</label>
                <input
                  type="text"
                  name="email"
                  placeholder="Enter email"
                  className="bg-white/10 border border-white/30 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
                />
                {state?.errors?.email && (
                  <p className="text-red-500 text-sm">{state.errors?.email}</p>
                )}
                <label>Password:</label>
                <div className="relative">
                  <input
                    type={isShowPassword ? "password" : "text"}
                    name="password"
                    placeholder="Enter Password"
                    className="w-full bg-white/10 border border-white/30 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
                  />
                  {state?.errors?.password && (
                    <p className="text-red-500 text-sm">
                      {state.errors?.password}
                    </p>
                  )}
                  <p
                    className="absolute flex items-center pointer right-0 top-1 text-2xl p-2"
                    onClick={() => setIsShowPassword((prev) => !prev)}
                  >
                    {!isShowPassword ? (
                      <FaRegEyeSlash className="text-gray-400" />
                    ) : (
                      <FaRegEye className="text-gray-400" />
                    )}
                  </p>
                </div>

                <motion.button
                  type="submit"
                  disabled={pending}
                  className="bg-blue-500 text-white p-4 rounded-2xl flex items-center justify-center gap-2 "
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                >
                  {pending ? "Registering..." : "Register Now"}{" "}
                  <TbPlayerTrackNext />
                </motion.button>

                {state?.error && <p className="text-red-500">{state.error}</p>}
                {state?.success && (
                  <p className="text-green-500">{state.success}</p>
                )}
              </form>

              <div className="flex items-center justify-center">
                <div className="flex-1  bg-white/10 border border-white/30"></div>
                <div className="p-4">OR</div>
                <div className="flex-1    bg-white/10 border border-white/30"></div>
              </div>

              <motion.button
                className="w-full bg-white/10 border border-white/30 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors flex items-center justify-center gap-2"
                whileTap={{ scale: 1 }}
                whileHover={{ scale: 1.03 }}
              >
                <FcGoogle size={22} />
                Login with Google
              </motion.button>

              <p className="text-center mt-4 text-white/80">
                Already have an account?
                <span
                  className="text-blue-400 ml-1 cursor-pointer"
                  onClick={() => router.push("/login")}
                >
                  Sign In
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
