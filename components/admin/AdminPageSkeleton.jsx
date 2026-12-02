export default function AdminPageSkeleton() {
  return (
    <div className="min-h-screen bg-[#f8f6fc] flex">
      <div className="hidden lg:block w-64 bg-[#280063] p-6 space-y-4">
        <div className="h-10 rounded-xl bg-white/15 animate-pulse" />
        <div className="space-y-2.5 pt-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 rounded-xl bg-white/10 animate-pulse" />
          ))}
        </div>
      </div>
      <div className="flex-1 p-6 lg:p-8 space-y-6">
        <div className="h-14 rounded-2xl bg-white border border-purple-100 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-white border border-purple-100 animate-pulse"
            />
          ))}
        </div>
        <div className="h-72 rounded-2xl bg-white border border-purple-100 animate-pulse" />
      </div>
    </div>
  );
}
