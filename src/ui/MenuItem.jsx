/* eslint-disable react/prop-types */
import { useState } from "react";

const CoffeeList = ({ coffee }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div 
        className="group block h-full cursor-pointer"
        onClick={() => setShowDetails(true)}
      >
        <div className="bg-white/10 backdrop-blur-custom border border-camel/20 rounded-2xl p-6 h-full flex flex-col items-center text-center hover-lift hover:bg-white/15 hover:border-camel/40 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-camel/10">
          <div className="relative mb-4">
            <img
              src={coffee.image}
              alt={coffee.title}
              className="w-32 h-32 object-cover rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
          </div>
          
          <h3 className="text-white font-bold text-lg mb-2 group-hover:text-camel transition-colors duration-300">
            {coffee.title}
          </h3>
          
          <p className="text-slate-300 text-sm flex-grow line-clamp-2">
            {coffee.description || "A delicious coffee blend"}
          </p>
          
          <div className="mt-4 w-full">
            <div className="bg-camel/20 rounded-full px-3 py-1 text-camel text-sm font-medium">
              View Details
            </div>
          </div>
        </div>
      </div>

      {/* Modal for coffee details */}
      {showDetails && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-dark-brown/95 backdrop-blur-custom border border-camel/20 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-white gradient-text">
                  {coffee.title}
                </h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-camel hover:text-white transition-colors duration-200 p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Image */}
              <div className="mb-6">
                <img
                  src={coffee.image}
                  alt={coffee.title}
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div className="bg-white/5 rounded-xl p-4 border border-camel/10">
                  <h3 className="text-xl font-bold text-camel mb-2">Description</h3>
                  <p className="text-slate-200 leading-relaxed">
                    {coffee.description || "A carefully crafted coffee blend with rich flavors and aromas."}
                  </p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4 border border-camel/10">
                  <h3 className="text-xl font-bold text-camel mb-2">Ingredients</h3>
                  <p className="text-slate-200 leading-relaxed">
                    {coffee.ingredients || "Premium coffee beans, carefully selected and roasted to perfection."}
                  </p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4 border border-camel/10">
                  <h3 className="text-xl font-bold text-camel mb-2">Preparation</h3>
                  <p className="text-slate-200 leading-relaxed">
                    {coffee.howToPrepare || "Brew with hot water at 195-205°F for 4-5 minutes for optimal flavor extraction."}
                  </p>
                </div>
              </div>

              {/* Close button */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setShowDetails(false)}
                  className="px-8 py-3 bg-camel text-dark-brown font-semibold rounded-full hover:bg-camel/90 transition-colors duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CoffeeList;
