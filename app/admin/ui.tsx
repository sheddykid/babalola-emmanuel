"use client";
import {useState} from "react";
import {createClient} from "@supabase/supabase-js";
export default function AdminGate(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [message,setMessage]=useState("");
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 async function signIn(e:React.FormEvent){e.preventDefault();if(!url||!key){setMessage("Admin authentication is not configured yet. Add the Supabase project URL and anon key to the deployment environment, then enable email/password authentication and restrict admin access with Supabase Row Level Security.");return;}const client=createClient(url,key);const {error}=await client.auth.signInWithPassword({email,password});setMessage(error?error.message:"Signed in. Admin content management still needs to be connected to your Supabase tables.");}
 return <form onSubmit={signIn}><label htmlFor="email">Administrator email</label><input id="email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="submit">Sign in</button>{message&&<p className="notice" role="status">{message}</p>}</form>
}
