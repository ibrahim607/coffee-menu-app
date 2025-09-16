// Static version - no backend needed
import coffeeMenu from "../data/coffeeData";

// Function for fetching coffee data from static file
const fetchCoffeeData = async () => {
  // Simulate API delay for consistency with the original version
  await new Promise(resolve => setTimeout(resolve, 100));
  return coffeeMenu;
};

export default fetchCoffeeData;

