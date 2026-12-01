import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";
import AdminGate from "../ui";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) redirect("/admin?setup=required");
  const store = await cookies();
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(values) { values.forEach(({ name, value, options }) => store.set(name, value, options)); },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin");
  return <section className="admin-shell">
    <div className="kicker">Authenticated private area</div>
    <h1>Website dashboard</h1>
    <p>Signed in as {user.email}. This private area is protected by a server-validated Supabase session.</p>
    <div className="content-block">
      <h3>Management workspace</h3>
      <p>The authentication foundation is active. Editable profile sections, project records and journal publishing still need database tables and Row Level Security policies before this dashboard can manage public content.</p>
      <AdminGate signedIn />
    </div>
  </section>;
}
