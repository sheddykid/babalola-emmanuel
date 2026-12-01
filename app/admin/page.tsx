import type {Metadata} from "next";
import AdminGate from "./ui";
import {createSupabaseServerClient} from "@/lib/supabase/server";
export const metadata:Metadata={title:"Private Admin"};
export default async function Admin(){
 const supabase=await createSupabaseServerClient();
 const configured=!!supabase;
 const {data}=supabase?await supabase.auth.getUser():{data:{user:null}};
 return <section className="admin-shell"><div className="kicker">Private area</div><h1>Website administration</h1>{!configured?<><p>Admin access is not active yet. Configure Supabase credentials in the deployment environment to enable authenticated access.</p><div className="notice">Required: a Supabase project, email/password authentication, NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY. Protect future content tables with Row Level Security.</div></>:data.user?<><p>Signed in as {data.user.email}. The secure sign-in foundation is active; editable content management is the next implementation step.</p><p className="notice">No private profile data is exposed through this area.</p><AdminGate signedIn/></>:<><p>Sign in with the administrator account configured in Supabase.</p><AdminGate/></>}</section>
}