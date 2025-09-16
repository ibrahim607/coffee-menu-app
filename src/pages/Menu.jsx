import Header from "../ui/Header";
import Search from "../ui/Search";
import CoffeeMenu from "../ui/CoffeeMenu";
import { useState } from "react";

export default function Menu() {
  const [search, setSearch] = useState("");
  
  return (
    <div className="bg-menu-bg bg-cover bg-center bg-fixed min-h-screen relative">
      {/* Overlay for better content readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <Header />
      
      {/* Page title */}
      <div className="relative z-10 pt-20 pb-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-shadow-lg">
            Our <span className="gradient-text">Coffee Menu</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto px-4 text-shadow">
            Discover our carefully crafted selection of premium coffee beverages
          </p>
        </div>
      </div>
      
      {/* Search and menu content */}
      <div className="relative z-10">
        <Search search={search} setSearch={setSearch} />
        <CoffeeMenu search={search} />
      </div>
    </div>
  );
}
