import React from "react";
import { useForm } from "react-hook-form";

function MyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md p-8 border shadow-2xl bg-white/20 backdrop-blur-xl border-white/30 rounded-2xl">
        
        <h2 className="relative mb-8 text-3xl font-extrabold tracking-wide text-center text-white">
          Register
          <span className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-16 h-[3px] bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></span>
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-white">Name</label>
            <input
              {...register("Username", { required: "Name is required" })}
              className="w-full px-4 py-3 text-gray-800 border border-gray-300 rounded-lg shadow-md bg-white/80 focus:outline-none focus:ring-4 focus:ring-yellow-300"
            />
            {errors.Username && (
              <p className="mt-1 text-sm text-yellow-200">{errors.Username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-white">Email</label>
            <input
              {...register("Email", { required: "Email is required" })}
              className="w-full px-4 py-3 text-gray-800 border border-gray-300 rounded-lg shadow-md bg-white/80 focus:outline-none focus:ring-4 focus:ring-yellow-300"
            />
            {errors.Email && (
              <p className="mt-1 text-sm text-yellow-200">{errors.Email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-white">Password</label>
            <input
              type="password"
              {...register("Password", { required: "Password is required" })}
              className="w-full px-4 py-3 text-gray-800 border border-gray-300 rounded-lg shadow-md bg-white/80 focus:outline-none focus:ring-4 focus:ring-yellow-300"
            />
            {errors.Password && (
              <p className="mt-1 text-sm text-yellow-200">{errors.Password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-6 py-3 font-semibold text-white transition-all duration-300 transform rounded-lg shadow-lg bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-orange-400 hover:to-yellow-500 hover:scale-105 active:scale-95"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default MyForm;
