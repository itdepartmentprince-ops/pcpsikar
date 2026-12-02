import { Suspense } from "react";
import { requireAdminPageUser } from "@/components/admin/adminServerAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import AdminResourceManager from "@/components/admin/AdminResourceManager";
import * as courseModel from "@/app/api/models/courseModel.js";

async function CoursesContent() {
  const user = await requireAdminPageUser();
  const rows = JSON.parse(JSON.stringify(await courseModel.listCourses()));

  return (
    <AdminShell
      user={user}
      title="Courses & Batches"
      subtitle="Manage NEET, IIT-JEE, and Foundation batches stored in pcpdb.courses"
    >
      <AdminResourceManager
        resourceLabel="Courses"
        singularLabel="Course"
        endpoint="/api/courses"
        initialRows={rows}
        searchKeys={["title", "target_exam", "category", "campus"]}
        filterField="category"
        filterOptions={[
          { value: "NEET", label: "NEET" },
          { value: "JEE", label: "JEE" },
          { value: "Pre-Foundation", label: "Pre-Foundation" },
          { value: "Board + Foundation", label: "Board + Foundation" },
        ]}
        columns={[
          { key: "title", label: "Course Title", subKey: "slug", bold: true },
          { key: "category", label: "Category", type: "badge" },
          { key: "target_exam", label: "Target Exam", subKey: "duration" },
          { key: "campus", label: "Campus", subKey: "fee_summary" },
          { key: "status", label: "Status", type: "badge" },
        ]}
        fields={[
          { name: "title", label: "Course Title", required: true, placeholder: "e.g. NEET-UG Target Batch" },
          { name: "slug", label: "URL Slug (optional)", placeholder: "auto-generated if blank" },
          {
            name: "category",
            label: "Category",
            type: "select",
            required: true,
            defaultValue: "NEET",
            options: ["NEET", "JEE", "Pre-Foundation", "Board + Foundation"],
          },
          { name: "badge", label: "Badge Label", placeholder: "Flagship / Top Rankers" },
          { name: "target_exam", label: "Target Exam", required: true, placeholder: "NEET UG 2027" },
          { name: "duration", label: "Duration", required: true, placeholder: "1 Year / 2 Years" },
          { name: "fee_summary", label: "Fee / Scholarship Summary", required: true, placeholder: "P-SAT up to 90%" },
          {
            name: "campus",
            label: "Campus",
            type: "select",
            required: true,
            defaultValue: "All Campuses",
            options: ["All Campuses", "Sikar Palwas", "Sikar Piprali", "Jaipur"],
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            defaultValue: "active",
            options: ["active", "draft", "archived"],
          },
        ]}
      />
    </AdminShell>
  );
}

export default function AdminCoursesPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <CoursesContent />
    </Suspense>
  );
}
