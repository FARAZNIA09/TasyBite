
"use client";

import { useState, useEffect } from "react";
import ShopCard from "../components/home/ShopCard";
import RegisterForm from "../components/auth/RegisterForm";

const shops = [
  {
    id: 1,
    shopName: "Biryani House",
    location: "Lucknow",
    rating: 4.5,
    speciality: "Chicken Biryani",
    category: "Biryani",
  },
  {
    id: 2,
    shopName: "Kebab Corner",
    location: "Lucknow",
    rating: 4.8,
    speciality: "Galouti Kebab",
    category: "Kebab",
  },
  {
    id: 3,
    shopName: "Pizza Point",
    location: "Delhi",
    rating: 4.2,
    speciality: "Cheese Pizza",
    category: "Pizza",
  },
  {
    id: 4,
    shopName: "Royal Biryani",
    location: "Delhi",
    rating: 4.6,
    speciality: "Mutton Biryani",
    category: "Biryani",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Search and category filtering
  const filteredShops = shops.filter((shop) => {
    const matchesSearch = (
      `${shop.shopName} ${shop.location} ${shop.speciality}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
    

    const matchesCategory =
      selectedCategory === "All" ||
      shop.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });


  useEffect(() => {
  document.title = `TasyBite | ${filteredShops.length} Shops Found`;
}, [filteredShops.length]);

  return (
    <main className="p-8">

      <RegisterForm />

      <h1 className="mb-3 text-3xl font-bold">
        Discover Local Food
      </h1>

      <p className="mb-5 text-gray-500">
        Find famous food shops near you.
      </p>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search shops, locations or food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-5 w-full rounded-xl border p-3 outline-none focus:border-orange-500"
      />

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="mb-5 rounded-xl border p-3"
      >
        <option value="All">All Categories</option>
        <option value="Biryani">Biryani</option>
        <option value="Kebab">Kebab</option>
        <option value="Pizza">Pizza</option>
      </select>

      {/* Shop Count */}
      <p className="mb-4 text-gray-500">
        Available food shops: {filteredShops.length}
      </p>

      {/* Shop Cards */}
      {filteredShops.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {filteredShops.map((shop) => (
            <ShopCard
              key={shop.id}
              shopName={shop.shopName}
              location={shop.location}
              rating={shop.rating}
              speciality={shop.speciality}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">
          No shops found. Try another search.
        </p>
      )}

    </main>
  );
}
