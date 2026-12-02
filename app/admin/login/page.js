import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSessionUser } from "@/components/admin/adminServerAuth";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

async function LoginGate() {
  const user = await getAdminSessionUser();
  if (user) {
    redirect("/admin");
  }
  return <AdminLoginForm />;
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<AdminLoginForm />}>
      <LoginGate />
    </Suspense>
  );
}
