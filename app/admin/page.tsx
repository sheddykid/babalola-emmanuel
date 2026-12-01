import type {Metadata} from "next";
import AdminGate from "./ui";
export const metadata:Metadata={title:"Private Admin"};
export default function Admin(){return <section className="admin-shell"><div className="kicker">Private area</div><h1>Website administration</h1><p>This area is restricted. Sign in with the administrator account configured in Supabase. Public visitors cannot access protected admin content.</p><AdminGate/></section>}
