'use client'

import { useRouter } from "next/navigation";
import { useState } from "react";

function Login(){
  const router=useRouter();
  const[email,setEmail]=useState('');
  const handleLogin=async()=>{
    document.cookie = "token=8866; path=/";
    router.push('/dashboard');
  }
  return(
    <>
      <div>
        <h2>Login Page</h2>
        <input type="email" placeholder="enter email" onChange={(e)=>setEmail(e.target.value)}/>
        <input type="button" onClick={handleLogin} value='login'/>
      </div>
    </>
  )
}
export default Login;