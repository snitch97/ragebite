export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-[#99FF00] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[#E4FAFB] font-mono text-sm">Loading...</p>
      </div>
    </div>
  );
}
