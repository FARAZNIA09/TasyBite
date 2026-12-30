
"use client";

import { useEffect, useState } from "react";
import { getAllShops, Shop } from "../../services/shopService";

export default function ApiShopList() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchShops = async () => {
      try {
        setLoading(true);

        const data = await getAllShops();

        setShops(data);
      } catch (err) {
        setError("Unable to load shops.");
      } finally {
        setLoading(false);
      }
    };

    fetchShops();
  }, []);

  if (loading) {
    return <p>Loading shops...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div>
      {shops.map((shop) => (
        <div key={shop.id} className="mb-3 rounded-xl border p-4">
          <h2 className="font-bold">{shop.shopName}</h2>
          <p>{shop.location}</p>
          <p>⭐ {shop.rating}</p>
          <p>{shop.speciality}</p>
        </div>
      ))}
    </div>
  );
}
