import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminGate from "../ui";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin?setup=required");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin");

  return <section className="admin-shell">
    <div className="kicker">Authenticated private area</div>
    <h1>Website dashboard</h1>
    <p>Signed in as {user.email}. This private area is protected by a server-validated Supabase session.</p>
    <div className="content-block">
      <h3>Management workspace</h3>
      <div>
        <p>Authentication is active. Editable profile sections, project records and journal publishing still need database tables and Row Level Security policies before this dashboard can manage public content.</p>
        <AdminGate signedIn />
      </div>
    </div>
  </section>;
}
