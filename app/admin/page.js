import { Suspense } from "react";
import Link from "next/link";
import { requireAdminPageUser } from "@/components/admin/adminServerAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageSkeleton from "@/components/admin/AdminPageSkeleton";
import { getDashboardOverview } from "@/app/api/models/dashboardModel.js";

const STATUS_BADGE = {
  new: "bg-purple-50 text-[#280063] border-purple-200",
  contacted: "bg-amber-50 text-amber-800 border-amber-200",
  enrolled: "bg-emerald-50 text-emerald-700 border-emerald-200",
  closed: "bg-slate-100 text-slate-600 border-slate-200",
};

async function DashboardContent() {
  const user = await requireAdminPageUser();
  const overview = await getDashboardOverview();
  const { metrics, recentEnquiries, recentResults, coursesBreakdown } = overview;

  const cards = [
    {
      label: "Active Courses",
      value: metrics.activeCourses,
      sub: `${metrics.totalCourses} total programs in pcpdb`,
      href: "/admin/courses",
      accent: "border-purple-200 bg-purple-50/50 text-[#280063]",
    },
    {
      label: "Toppers & Results",
      value: metrics.totalResults,
      sub: `${metrics.featuredResults} featured highlights`,
      href: "/admin/results",
      accent: "border-amber-200 bg-amber-50/60 text-amber-900",
    },
    {
      label: "Student Enquiries",
      value: metrics.totalEnquiries,
      sub: `${metrics.newEnquiries} new awaiting callback`,
      href: "/admin/enquiries",
      accent: "border-emerald-200 bg-emerald-50/60 text-emerald-800",
    },
    {
      label: "Admin Login Users",
      value: metrics.activeUsers,
      sub: `${metrics.totalUsers} records in login table`,
      href: "/admin/users",
      accent: "border-sky-200 bg-sky-50/60 text-sky-800",
    },
  ];

  return (
    <AdminShell
      user={user}
      title="PCP Admin Dashboard"
      subtitle={`Welcome back, ${user.name} • Live data from XAMPP MySQL (pcpdb)`}
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {cards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="bg-white rounded-2xl border border-purple-100/90 p-5 hover:border-[#280063]/40 hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {card.label}
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${card.accent}`}
                >
                  Open →
                </span>
              </div>
              <div className="text-3xl font-black text-[#280063] mt-2 tabular-nums">
                {card.value}
              </div>
              <div className="text-xs text-slate-600 mt-1">{card.sub}</div>
            </Link>
          ))}
        </div>

        {/* Main 2-Column Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Recent Enquiries */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-100/90 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-purple-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-[#280063]">
                  Recent Admission Enquiries
                </h2>
                <div className="text-xs text-slate-500">
                  Latest student leads recorded in `pcpdb.enquiries`
                </div>
              </div>
              <Link
                href="/admin/enquiries"
                className="text-xs font-bold text-[#280063] hover:underline"
              >
                Manage All →
              </Link>
            </div>
            <div className="divide-y divide-purple-100/70">
              {recentEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-purple-50/30"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">
                      {enq.student_name}
                    </div>
                    <div className="text-xs text-slate-600 truncate">
                      {enq.course_interest} • {enq.campus} ({enq.phone})
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize shrink-0 ${
                      STATUS_BADGE[enq.status] || STATUS_BADGE.new
                    }`}
                  >
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Recent Results & Category Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-purple-100/90 shadow-xs overflow-hidden">
              <div className="px-5 py-4 border-b border-purple-100 flex items-center justify-between">
                <h2 className="text-base font-extrabold text-[#280063]">
                  Top Results Showcase
                </h2>
                <Link
                  href="/admin/results"
                  className="text-xs font-bold text-[#280063] hover:underline"
                >
                  Edit Results →
                </Link>
              </div>
              <div className="divide-y divide-purple-100/70">
                {recentResults.map((resItem) => (
                  <div
                    key={resItem.id}
                    className="px-5 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        {resItem.student_name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {resItem.exam_name} {resItem.exam_year} • {resItem.score_or_percentile}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFCC00]/25 text-[#280063] text-xs font-extrabold shrink-0">
                      {resItem.rank_label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-purple-100/90 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-[#280063]">
                  Programs by Stream
                </h2>
                <Link
                  href="/admin/courses"
                  className="text-xs font-bold text-[#280063] hover:underline"
                >
                  View Courses →
                </Link>
              </div>
              <div className="space-y-2.5">
                {coursesBreakdown.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between rounded-xl bg-[#f8f6fc] border border-purple-100 px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-bold text-slate-800">{item.category}</span>
                    <span className="font-extrabold text-[#280063] tabular-nums">
                      {item.count} {Number(item.count) === 1 ? "Course" : "Courses"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
