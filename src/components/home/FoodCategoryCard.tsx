type FoodCategoryCardProps = {
  name: string;
  icon: string;
  description: string;
};

function FoodCategoryCard({
  name,
  icon,
  description,
}: FoodCategoryCardProps) {

  return (
    <div className="rounded-xl border p-5">

      <div className="text-4xl">
        {icon}
      </div>

      <h2 className="mt-3 text-xl font-bold">
        {name}
      </h2>

      <p className="mt-2 text-gray-500">
        {description}
      </p>

    </div>
  );
}

export default FoodCategoryCard;