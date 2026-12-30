
type ShopCardProps = {
  shopName: string;
  location: string;
  rating: number;
  speciality: string;
};

function ShopCard({
  shopName,
  location,
  rating,
  speciality,
}: ShopCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Shop Image Placeholder */}
      <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-orange-50 text-5xl">
        🍽️
      </div>

      {/* Shop Information */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-xl font-bold text-gray-900">
          {shopName}
        </h2>

        <span className="shrink-0 rounded-lg bg-green-50 px-2 py-1 text-sm font-semibold text-green-700">
          ⭐ {rating}
        </span>
      </div>

      <p className="mt-2 text-sm text-gray-500">
        📍 {location}
      </p>

      <div className="mt-4 rounded-lg bg-orange-50 p-3">
        <p className="text-xs font-medium text-orange-600">
          FAMOUS FOR
        </p>

        <p className="mt-1 font-semibold text-gray-800">
          {speciality}
        </p>
      </div>

      <button
        type="button"
        className="mt-4 w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
      >
        Explore Shop
      </button>
    </div>
  );
}

export default ShopCard;
