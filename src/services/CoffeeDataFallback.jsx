// Fallback version that uses static data by default
import coffeeMenu from "../data/coffeeData";

// Function for fetching coffee data with fallback
const fetchCoffeeData = async () => {
  // Try to fetch from API first, fallback to static data
  try {
    // Determine if we're in production or development
    const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
    
    const apiUrl = isProduction 
      ? "/.netlify/functions/coffee-menu"
      : "http://localhost:3000/api/coffee-menu";
    
    const response = await fetch(apiUrl);
    
    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      throw new Error('API not available');
    }
  } catch (error) {
    console.log('Using static data as fallback');
    // Return static data if API fails
    return coffeeMenu;
  }
};

export default fetchCoffeeData;
