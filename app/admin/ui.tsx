"use client";
import {useState} from "react";
import {createBrowserClient} from "@supabase/ssr";
export default function AdminGate({signedIn=false}:{signedIn?:boolean}){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [message,setMessage]=useState("");
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 async function signIn(e:React.FormEvent){e.preventDefault();if(!url||!key)return;const client=createBrowserClient(url,key);const {error}=await client.auth.signInWithPassword({email,password});if(error){setMessage(error.message);return;}window.location.reload();}
 async function signOut(){if(url&&key){const client=createBrowserClient(url,key);await client.auth.signOut();window.location.reload();}}
 if(signedIn)return <button onClick={signOut}>Sign out</button>;
 return <form onSubmit={signIn}><label htmlFor="email">Administrator email</label><input id="email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="submit">Sign in</button>{message&&<p className="notice" role="status">{message}</p>}</form>
}