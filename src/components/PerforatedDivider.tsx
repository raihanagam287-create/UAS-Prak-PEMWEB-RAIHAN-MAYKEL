export default function PerforatedDivider() {
  return (
    <div className="relative h-6 my-2" aria-hidden="true">
      <div className="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-line" />
      <div className="absolute inset-0 flex items-center justify-between px-0">
        <span className="w-3 h-3 rounded-full bg-white border border-line -ml-1.5" />
        <span className="w-3 h-3 rounded-full bg-white border border-line -mr-1.5" />
      </div>
    </div>
  );
}
