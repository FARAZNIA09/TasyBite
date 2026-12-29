import Navbar from "../components/layout/Navbar";

import FoodCategoryCard from "../components/home/FoodCategoryCard";

export default function Home() {

  return (
    <main className="min-h-screen bg-white p-8">

      <h1 className="mb-8 text-3xl font-bold">
        Explore Food Categories
      </h1>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

        <FoodCategoryCard
          name="Biryani"
          icon="🍛"
          description="Discover famous biryani shops."
        />

        <FoodCategoryCard
          name="Pizza"
          icon="🍕"
          description="Explore popular pizza places."
        />

        <FoodCategoryCard
          name="Burgers"
          icon="🍔"
          description="Find delicious local burgers."
        />

        <FoodCategoryCard
          name="Desserts"
          icon="🍰"
          description="Discover sweet destinations."
        />

      </div>

    </main>
  );
}