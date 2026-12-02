import { Suspense } from "react";
import { requireAdminPageUser } from "@/components/admin/adminServerAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import AdminResourceManager from "@/components/admin/AdminResourceManager";
import * as resultModel from "@/app/api/models/resultModel.js";

async function ResultsContent() {
  const user = await requireAdminPageUser();
  const rows = JSON.parse(JSON.stringify(await resultModel.listResults()));

  return (
    <AdminShell
      user={user}
      title="Results & Toppers"
      subtitle="Manage AIR rankers and merit results in pcpdb.results"
    >
      <AdminResourceManager
        resourceLabel="Results"
        singularLabel="Result"
        endpoint="/api/results"
        initialRows={rows}
        searchKeys={["student_name", "exam_name", "rank_label", "campus"]}
        filterField="stream"
        filterOptions={[
          { value: "NEET", label: "NEET" },
          { value: "JEE Advanced", label: "JEE Advanced" },
          { value: "JEE Main", label: "JEE Main" },
          { value: "Foundation", label: "Foundation" },
        ]}
        columns={[
          { key: "student_name", label: "Student Name", subKey: "campus", bold: true },
          { key: "stream", label: "Stream", type: "badge" },
          { key: "exam_name", label: "Exam", subKey: "exam_year" },
          { key: "rank_label", label: "Rank", subKey: "score_or_percentile", bold: true },
          {
            key: "is_featured",
            label: "Featured",
            type: "badge",
            trueLabel: "Featured",
            falseLabel: "Standard",
          },
        ]}
        fields={[
          { name: "student_name", label: "Student Name", required: true, placeholder: "Mahesh Kumar" },
          {
            name: "stream",
            label: "Stream",
            type: "select",
            required: true,
            defaultValue: "NEET",
            options: ["NEET", "JEE Advanced", "JEE Main", "Foundation"],
          },
          { name: "exam_name", label: "Exam Name", required: true, placeholder: "NEET UG / JEE Main" },
          { name: "exam_year", label: "Exam Year", type: "number", required: true, defaultValue: 2026 },
          { name: "rank_label", label: "Rank Badge", required: true, placeholder: "AIR 1 / State Topper" },
          { name: "score_or_percentile", label: "Score / Percentile", required: true, placeholder: "720 / 720 or 99.98 %ile" },
          { name: "campus", label: "Campus", defaultValue: "PCP Sikar" },
          { name: "is_featured", label: "Feature on Toppers Showcase", type: "checkbox", defaultValue: true },
        ]}
      />
    </AdminShell>
  );
}

export default function AdminResultsPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <ResultsContent />
    </Suspense>
  );
}
