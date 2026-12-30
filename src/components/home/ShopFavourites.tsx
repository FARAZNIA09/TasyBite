type ShopCardProps = {
  shopName: string;
  location: string;
  rating: number;
  speciality: string;
};

function ShopFavourites({
  shopName,
  location,
  rating,
  speciality,
}: ShopCardProps) {
  return (
    <div className="rounded-xl border p-5">
      <h2 className="text-xl font-bold">{shopName}</h2>

      <p className="text-gray-500">{location}</p>

      <p>Rating: ⭐ {rating}</p>

      <p>Speciality: {speciality}</p>
    </div>
  );
}

export default ShopFavourites;