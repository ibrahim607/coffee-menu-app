/* eslint-disable react/prop-types */
import { useQuery } from "@tanstack/react-query";
import fetchCoffeeData from "../services/CoffeeDataFallback";
import CoffeeList from "./MenuItem";

export default function Menu({ search }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["coffeeData"],
    queryFn: fetchCoffeeData,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-camel mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading our coffee selection...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    console.error("Error fetching data:", error);
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <p className="text-white text-lg mb-2">Oops! Something went wrong</p>
          <p className="text-slate-300">Please try again later</p>
        </div>
      </div>
    );
  }

  // Safety check to prevent crashes
  if (!data || !Array.isArray(data)) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="text-yellow-400 text-6xl mb-4">☕</div>
          <p className="text-white text-lg mb-2">Loading coffee data...</p>
          <p className="text-slate-300">Please wait a moment</p>
        </div>
      </div>
    );
  }

  const filteredData = data.filter((coffee) => {
    return search.toLowerCase() === ""
      ? coffee
      : coffee.title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="px-4 pb-20">
      {filteredData.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">☕</div>
          <p className="text-white text-xl mb-2">No coffee found</p>
          <p className="text-slate-300">Try searching with different keywords</p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredData.map((coffee, index) => (
              <div
                key={coffee.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CoffeeList coffee={coffee} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
