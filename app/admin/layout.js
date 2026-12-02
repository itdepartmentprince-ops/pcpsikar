export const metadata = {
  title: "Admin Console | PCP Sikar",
  description: "PCP Sikar administrative management portal backed by Express MVC and MySQL.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return <>{children}</>;
}
