export default function SkeletonCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-8">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-24 bg-gray-200 rounded-xl animate-pulse"
        />
      ))}
    </div>
  );
}
