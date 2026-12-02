import { Suspense } from "react";
import { requireAdminPageUser } from "@/components/admin/adminServerAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import AdminResourceManager from "@/components/admin/AdminResourceManager";
import ChangePasswordCard from "@/components/admin/ChangePasswordCard";
import * as loginModel from "@/app/api/models/loginModel.js";

async function UsersContent() {
  const user = await requireAdminPageUser();
  const rows = JSON.parse(JSON.stringify(await loginModel.listUsers())).map((u) => ({
    ...u,
    last_login_display: u.last_login_display || "Never",
  }));

  return (
    <AdminShell
      user={user}
      title="Login Accounts (pcpdb.login)"
      subtitle="Create, edit, and manage admin credentials stored in MySQL login table"
    >
      <div className="space-y-6">
        <ChangePasswordCard />

        <AdminResourceManager
          resourceLabel="Login Users"
          singularLabel="Login User"
          endpoint="/api/users"
          initialRows={rows}
          currentUserId={user.id}
          searchKeys={["name", "email", "username", "role"]}
          filterField="status"
          filterOptions={[
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ]}
          columns={[
            { key: "name", label: "Full Name", subKey: "email", bold: true },
            { key: "username", label: "Username", subKey: "last_login_display" },
            { key: "role", label: "Role", type: "badge" },
            { key: "status", label: "Status", type: "badge" },
          ]}
          fields={[
            { name: "name", label: "Full Name", required: true, placeholder: "Admissions Coordinator" },
            { name: "email", label: "Email Address", type: "email", required: true, placeholder: "user@pcpsikar.com" },
            { name: "username", label: "Username", required: true, placeholder: "coordinator" },
            {
              name: "password",
              label: "Password",
              type: "password",
              required: true,
              clearOnEdit: true,
              placeholder: "Minimum 6 characters",
            },
            {
              name: "role",
              label: "Role",
              type: "select",
              defaultValue: "admin",
              options: ["super_admin", "admin", "editor"],
            },
            {
              name: "status",
              label: "Account Status",
              type: "select",
              defaultValue: "active",
              options: ["active", "inactive"],
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <UsersContent />
    </Suspense>
  );
}
