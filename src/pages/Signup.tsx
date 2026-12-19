import { useState } from "react";
interface User {
  f_name: string;
  l_name: string;
  password: string;
  email: string;
}

export default function SignUp() {
  const [user, setUser] = useState<User>({
    f_name: "",
    l_name: "",
    password: "",
    email: "",
  });
   async function signClick(){
    if (!user.f_name || !user.email || !user.password){
      return;
    }
    try{
      let res= await fetch("http://localhost:5000/adduser",{
      method: 'POST',
      headers:{
        'Content-Type': "application/json"
      },
      body: JSON.stringify(user)
    })
    if (!res.ok){
      console.log("Sign up failed!")
    }
    let data=await res.json()

    console.log("Data in signClick (frontend): ", data)
    
    window.location.href= data.path
    } catch(err){
      console.log("Error in (signClick) frontend: ", err)
    }
    

   }
  async function handleG(){
    window.location.href= ("http://localhost:5000/auth/google")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <form
        onSubmit={(e) => {
    e.preventDefault();
    signClick();
  }}
        className="w-full max-w-md space-y-5 rounded-2xl bg-gray-900 p-8 shadow-xl"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>
          <p className="mt-2 text-gray-400">
            Sign up to get started
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            name="f_name"
            value={user.f_name}
            onChange={(e)=>setUser({...user, f_name: e.target.value})}
            placeholder="First Name"
            required
            className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
          />

          <input
            name="l_name"
            value={user.l_name}
            onChange={(e)=>setUser({...user, l_name: e.target.value})}
            placeholder="Last Name"
            required
            className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
          />
        </div>

        <input
          type="email"
          name="email"
          value={user.email}
          onChange={(e)=>setUser({...user, email: e.target.value})}
          placeholder="Email Address"
          required
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
        />

        <input
          type="password"
          name="password"
          value={user.password}
          onChange={(e)=>setUser({...user, password: e.target.value})}
          placeholder="Password"
          required
          minLength={8}
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
        />

        <button
        
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Create Account
        </button>
        <button onClick={handleG} type="button" className="bg-blue-900 p-3 font-bold text-blue-300 rounded-2xl">Continue with Google</button>

        <p className="text-center text-sm text-gray-400"> 
          Already have an account?{" "}
          <a href="/signin" className="text-blue-400 hover:underline">
            Sign in
          </a>
        </p>
      </form>
    </div>
  );
}
