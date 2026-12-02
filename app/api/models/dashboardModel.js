import { query } from "../config/db.js";

export async function getDashboardOverview() {
  const [[courseStats]] = await query(
    "SELECT COUNT(*) AS totalCourses, SUM(CASE WHEN `status` = 'active' THEN 1 ELSE 0 END) AS activeCourses FROM `courses`"
  );
  const [[resultStats]] = await query(
    "SELECT COUNT(*) AS totalResults, SUM(CASE WHEN `is_featured` = 1 THEN 1 ELSE 0 END) AS featuredResults FROM `results`"
  );
  const [[enquiryStats]] = await query(
    "SELECT COUNT(*) AS totalEnquiries, SUM(CASE WHEN `status` = 'new' THEN 1 ELSE 0 END) AS newEnquiries, SUM(CASE WHEN `status` = 'enrolled' THEN 1 ELSE 0 END) AS enrolledEnquiries FROM `enquiries`"
  );
  const [[userStats]] = await query(
    "SELECT COUNT(*) AS totalUsers, SUM(CASE WHEN `status` = 'active' THEN 1 ELSE 0 END) AS activeUsers FROM `login`"
  );

  const [recentEnquiries] = await query(
    "SELECT `id`, `student_name`, `phone`, `course_interest`, `campus`, `city`, `status`, `created_at` FROM `enquiries` ORDER BY `id` DESC LIMIT 5"
  );
  const [recentResults] = await query(
    "SELECT `id`, `student_name`, `exam_name`, `exam_year`, `rank_label`, `score_or_percentile`, `stream` FROM `results` ORDER BY `exam_year` DESC, `id` DESC LIMIT 5"
  );
  const [coursesBreakdown] = await query(
    "SELECT `category`, COUNT(*) AS count FROM `courses` GROUP BY `category`"
  );

  return {
    metrics: {
      totalCourses: Number(courseStats?.totalCourses || 0),
      activeCourses: Number(courseStats?.activeCourses || 0),
      totalResults: Number(resultStats?.totalResults || 0),
      featuredResults: Number(resultStats?.featuredResults || 0),
      totalEnquiries: Number(enquiryStats?.totalEnquiries || 0),
      newEnquiries: Number(enquiryStats?.newEnquiries || 0),
      enrolledEnquiries: Number(enquiryStats?.enrolledEnquiries || 0),
      totalUsers: Number(userStats?.totalUsers || 0),
      activeUsers: Number(userStats?.activeUsers || 0),
    },
    recentEnquiries,
    recentResults,
    coursesBreakdown,
  };
}
