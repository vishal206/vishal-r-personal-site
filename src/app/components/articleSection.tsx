export default function ArticleSection() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="uppercase font-light text-xs text-green-400 font-mono tracking-[.25rem]">
        Articles I wrote
      </div>

      <div className="grid grid-cols-4 grid-rows-2 gap-6 mt-4 h-[50vh]">
        <div className="col-span-2 row-span-2 bg-gray-100 rounded-2xl">
          <div className="aspect-video bg-blue-600 rounded-t-2xl" />
        </div>
        <div className="col-start-3 bg-gray-100 rounded-2xl">
          <div className="aspect-video bg-blue-600 rounded-t-2xl" />
        </div>
        <div className="col-start-3 row-start-2 bg-gray-100 rounded-2xl">
          <div className="aspect-video bg-blue-600 rounded-t-2xl" />
        </div>
        <div className="col-start-4 row-start-1 bg-gray-100 rounded-2xl">
          <div className="aspect-video bg-blue-600 rounded-t-2xl" />
        </div>
        <div className="col-start-4 row-start-2 bg-gray-100 rounded-2xl">
          <div className="aspect-video bg-blue-600 rounded-t-2xl" />
        </div>
      </div>
    </div>
  );
}
