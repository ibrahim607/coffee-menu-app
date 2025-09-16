import axios from "axios";

// Axios function for fetching coffee data
const fetchCoffeeData = async () => {
  // Determine if we're in production or development
  const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
  
  // Use Netlify function in production, localhost in development
  const apiUrl = isProduction 
    ? "/.netlify/functions/coffee-menu"
    : "http://localhost:3000/api/coffee-menu";
    
  try {
    const response = await axios.get(apiUrl);
    return response.data; // React Query expects data only
  } catch (error) {
    console.error('Error fetching coffee data:', error);
    // Fallback to static data if API fails
    const { default: staticData } = await import('../data/coffeeData');
    return staticData;
  }
};

export default fetchCoffeeData;
