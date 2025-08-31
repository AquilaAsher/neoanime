export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-6 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-700 rounded w-64 mb-2" />
          <div className="h-4 bg-slate-700 rounded w-48 mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 space-y-8">
              <div className="h-64 bg-slate-700 rounded" />
              <div className="h-64 bg-slate-700 rounded" />
              <div className="h-64 bg-slate-700 rounded" />
            </div>
            <div className="space-y-6">
              <div className="h-48 bg-slate-700 rounded" />
              <div className="h-32 bg-slate-700 rounded" />
              <div className="h-32 bg-slate-700 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
