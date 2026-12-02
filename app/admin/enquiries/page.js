import { Suspense } from "react";
import { requireAdminPageUser } from "@/components/admin/adminServerAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import AdminResourceManager from "@/components/admin/AdminResourceManager";
import * as enquiryModel from "@/app/api/models/enquiryModel.js";

async function EnquiriesContent() {
  const user = await requireAdminPageUser();
  const rows = JSON.parse(JSON.stringify(await enquiryModel.listEnquiries()));

  return (
    <AdminShell
      user={user}
      title="Student Enquiries"
      subtitle="Track admission counselling requests in pcpdb.enquiries"
    >
      <AdminResourceManager
        resourceLabel="Enquiries"
        singularLabel="Enquiry"
        endpoint="/api/enquiries"
        initialRows={rows}
        searchKeys={["student_name", "phone", "course_interest", "city", "campus"]}
        filterField="status"
        filterOptions={[
          { value: "new", label: "New" },
          { value: "contacted", label: "Contacted" },
          { value: "enrolled", label: "Enrolled" },
          { value: "closed", label: "Closed" },
        ]}
        columns={[
          { key: "student_name", label: "Student", subKey: "city", bold: true },
          { key: "phone", label: "Phone", subKey: "email" },
          { key: "course_interest", label: "Course / Program", subKey: "campus" },
          { key: "status", label: "Lead Status", type: "badge" },
        ]}
        fields={[
          { name: "student_name", label: "Student Name", required: true, placeholder: "Aarav Choudhary" },
          { name: "phone", label: "Phone Number", required: true, placeholder: "9829011223" },
          { name: "email", label: "Email (optional)", type: "email", placeholder: "student@example.com" },
          { name: "course_interest", label: "Course Interest", required: true, placeholder: "NEET-UG Target / Dropper Batch" },
          {
            name: "campus",
            label: "Preferred Campus",
            type: "select",
            defaultValue: "Sikar Palwas",
            options: ["Sikar Palwas", "Sikar Piprali", "Jaipur", "Undecided"],
          },
          { name: "city", label: "City", placeholder: "Sikar / Jaipur / Jhunjhunu" },
          { name: "message", label: "Counselling Notes", type: "textarea", placeholder: "Scholarship or hostel enquiry notes..." },
          {
            name: "status",
            label: "Status",
            type: "select",
            defaultValue: "new",
            options: ["new", "contacted", "enrolled", "closed"],
          },
        ]}
      />
    </AdminShell>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <EnquiriesContent />
    </Suspense>
  );
}
