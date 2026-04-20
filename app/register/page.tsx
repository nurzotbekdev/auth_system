"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { registerUser } from "../service/authAPI";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || !surname || !address || !phone || !email || !password) {
      console.log("Barcha maydon to'ldiring.");
      return;
    }

    const data = {
      name,
      surname,
      address,
      phone,
      email,
      password,
    };

    try {
      await registerUser(data);

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  return (
    <>
      <div className="h-screen w-full flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-[#2A2A2A] rounded-lg w-110 mx-4"
        >
          <h1 className="text-center text-xl lg:text-2xl 2xl:text-3xl text-[#FFFFFF] font-bold pb-3 mt-4">
            Register
          </h1>

          <div className="flex items-center gap-2 mt-6">
            <input
              type="text"
              placeholder="First Name"
              className="px-4 bg-[#374151] py-2 rounded-md w-full placeholder:text-[#9CA3AF] text-white focus:bg-[#4B5563] focus:outline-none  border border-transparent  focus:border focus:border-[#374151]"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Last Name"
              className="px-4 bg-[#374151] py-2 rounded-md w-full placeholder:text-[#9CA3AF] text-white focus:bg-[#4B5563] focus:outline-none  border border-transparent  focus:border focus:border-[#374151]"
              onChange={(e) => setSurname(e.target.value)}
            />
          </div>

          <input
            type="text"
            placeholder="Address"
            className="px-4 bg-[#374151] py-2 rounded-md w-full placeholder:text-[#9CA3AF] text-white focus:bg-[#4B5563] focus:outline-none  border border-transparent  focus:border focus:border-[#374151] mt-4"
            onChange={(e) => setAddress(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="px-4 bg-[#374151] py-2 rounded-md w-full placeholder:text-[#9CA3AF] text-white focus:bg-[#4B5563] focus:outline-none  border border-transparent  focus:border focus:border-[#374151] mt-4"
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            className="px-4 bg-[#374151] py-2 rounded-md w-full placeholder:text-[#9CA3AF] text-white focus:bg-[#4B5563] focus:outline-none  border border-transparent  focus:border focus:border-[#374151] mt-4"
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="relative mt-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="px-4 bg-[#374151] py-2 rounded-md w-full placeholder:text-[#9CA3AF] text-white focus:bg-[#4B5563] focus:outline-none  border border-transparent  focus:border focus:border-[#374151]"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button className="mt-6 mb-4 bg-linear-to-r from-[#6366F1] to-[#3B82F6] w-full py-2 rounded-md text-white cursor-pointer text-lg font-semibold transition-all duration-300 hover:scale-102 hover:shadow-[0_0_20px_#6366F1] active:scale-95">
            Register
          </button>

          <p className="text-center text-[#FFFFFF] text-sm mb-2">
            Already have an account? <Link href="/login">Login</Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Register;
