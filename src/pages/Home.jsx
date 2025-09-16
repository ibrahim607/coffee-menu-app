import Header from "../ui/Header";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-home-bg bg-cover bg-center bg-fixed min-h-screen relative overflow-hidden">
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      <Header />
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Hero section */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-shadow-lg animate-fade-in">
            <span className="gradient-text">Coffee</span>
            <br />
            <span className="text-4xl md:text-5xl lg:text-6xl font-light">Menu</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-200 mb-12 max-w-2xl mx-auto leading-relaxed text-shadow animate-fade-in-delay">
            Discover the perfect blend of tradition and taste. 
            Explore our carefully curated collection of premium coffee beverages.
          </p>
          
          {/* CTA Button */}
          <div className="flex justify-center items-center animate-fade-in-delay-2">
            <Link
              to="/menu"
              className="group relative px-8 py-4 bg-camel text-dark-brown font-semibold rounded-full text-lg hover:bg-camel/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-camel/25"
            >
              <span className="relative z-10">Explore Menu</span>
              <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </Link>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-camel rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-1 h-1 bg-camel/60 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-camel/80 rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-camel/40 rounded-full animate-pulse delay-500"></div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-camel/60 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-camel rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
