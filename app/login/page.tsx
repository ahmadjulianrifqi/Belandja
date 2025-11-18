'use client';
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");
  const router = useRouter();

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md mx-auto">
      <h1 className="text-black text-2xl font-bold text-center mb-4">Login</h1>

      <form className="space-y-4" onSubmit={async e=>{
        e.preventDefault(); 
        setErr("");

        const res = await signIn("credentials", { email, password, redirect: false });

        if(!res || res.error){
          setErr(res?.error || "Login gagal");
          return;
        }

        router.replace("/");
      }}>
        <div className="text-black">
          <label className="block mb-1">Email</label>
          <input 
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            type="email" 
            className="w-full p-2 border rounded" 
            required 
          />
        </div>

        <div className="text-black">
          <label className="block mb-1">Password</label>
          <input 
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            type="password" 
            className="w-full p-2 border rounded" 
            required 
          />
        </div>

        {err && <div className="text-red-500 text-sm">{err}</div>}

        <button type="submit" className="w-full bg-emerald-500 text- p-2 rounded">
          Login
        </button>
      </form>

      <p className="text-center text-xs mt-2 text-gray-400">
        Admin default: admin@belandja.com / change-me-now
      </p>

      {/* Tambahan menu Register */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">Belum punya akun?</p>
        <button
          onClick={() => router.push("/register")}
          className="mt-1 text-emerald-600 text-sm hover:underline"
        >
          Daftar sekarang
        </button>
      </div>
    </div>
  );
}
