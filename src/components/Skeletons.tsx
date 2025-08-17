export function PostSkeleton() {
  return (
    <div className="card p-5">
      <div className="skeleton h-5 w-24" />
      <div className="mt-3 skeleton h-7 w-3/4" />
      <div className="mt-2 skeleton h-4 w-full" />
      <div className="mt-2 skeleton h-4 w-5/6" />
      <div className="mt-4 skeleton h-9 w-28" />
    </div>
  );
}

export function CommentSkeleton() {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        <div className="skeleton h-9 w-9 rounded-full" />
        <div className="flex-1">
          <div className="skeleton h-4 w-1/3" />
          <div className="mt-1 skeleton h-3 w-1/5" />
        </div>
      </div>
      <div className="mt-3 skeleton h-4 w-full" />
      <div className="mt-2 skeleton h-4 w-4/5" />
    </div>
  );
}
