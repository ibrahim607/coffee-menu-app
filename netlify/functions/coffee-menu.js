// Netlify serverless function for coffee menu data
exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  const coffeeMenu = [
    {
      title: "Black Coffee",
      description:
        "Black coffee is as simple as it gets with ground coffee beans soaked in hot water, served hot. And if you want to sound fancy, you can properly call it black coffee name: cafe noir.",
      ingredients: ["Coffee"],
      image:
        "https://images.unsplash.com/photo-1494314671902-399b18174975?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 1,
      howToPrepare: "Brew ground coffee in hot water and serve hot.",
    },
    {
      title: "Latte",
      description:
        "Like the most popular coffee drink out there, the latte consists of a shot of espresso and steamed milk with just a touch of foam. It can be ordered unflavored or flavored with everything from vanilla to pumpkin spice.",
      ingredients: ["Espresso", " Steamed milk"],
      image:
        "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&q=60&w=800&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxhdHRlfGVufDB8fDB8fHww",
      id: 2,
      howToPrepare:
        "Brew espresso and steam milk. Combine both and top with foam.",
    },
    {
      title: "Caramel Latte",
      description:
        "If you like latte with a special taste, caramel latte may be the best option to give you an experience of the natural sweetness and creaminess of steamed milk and caramel.",
      ingredients: ["Espresso", " Steamed milk", " Caramel syrup"],
      image:
        "https://images.unsplash.com/photo-1599398054066-846f28917f38?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 3,
      howToPrepare: "Brew espresso, steam milk, and mix with caramel syrup.",
    },
    {
      title: "Cappuccino",
      description:
        "Cappuccino is a latte made with more foam than steamed milk, often with a sprinkle of cocoa powder or cinnamon on top. Sometimes you can find variations that use cream instead of milk or ones that add flavorings as well.",
      ingredients: ["Espresso", " Steamed milk", " Foam"],
      image:
        "https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 4,
      howToPrepare: "Brew espresso, steam milk, top with foam.",
    },
    {
      title: "Americano",
      description:
        "With a similar flavor to black coffee, americano consists of an espresso shot diluted with hot water.",
      ingredients: ["Espresso", " Hot water"],
      image:
        "https://images.unsplash.com/photo-1532004491497-ba35c367d634?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 5,
      howToPrepare: "Brew espresso and dilute with hot water.",
    },
    {
      title: "Espresso",
      description:
        "Espresso shots can be served alone or used as a base for most coffee drinks, like latte and macchiato.",
      ingredients: ["Espresso"],
      image:
        "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 6,
      howToPrepare: "Brew espresso shot using an espresso machine.",
    },
    {
      title: "Macchiato",
      description:
        "Macchiato is another espresso-based drink that has a small amount of foam on top. It's the happy space between a cappuccino and a doppio.",
      ingredients: ["Espresso", " Foam"],
      image:
        "https://images.unsplash.com/photo-1557772611-722dabe20327?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 7,
      howToPrepare: "Brew espresso and top with a small amount of foam.",
    },
    {
      title: "Mocha",
      description:
        "For all you chocolate lovers out there, you will fall in love with a mocha. Mocha is a chocolate espresso drink with steamed milk and foam.",
      ingredients: ["Espresso", " Steamed milk", " Chocolate"],
      image:
        "https://images.unsplash.com/photo-1607260550778-aa9d29444ce1?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 8,
      howToPrepare: "Brew espresso, steam milk, and mix with chocolate.",
    },
    {
      title: "Hot Chocolate",
      description:
        "On cold winter days, a cup of hot chocolate makes you feel comfortable and happy. It also makes you feel good because it contains energizing caffeine.",
      ingredients: ["Chocolate", " Milk"],
      image:
        "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=60&w=800&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fGhvdCUyMGNob2NvbGF0ZXxlbnwwfHwwfHx8MA%3D%3D",
      id: 9,
      howToPrepare: "Melt chocolate, mix with hot milk, and serve.",
    },
    {
      title: "Chai Latte",
      description:
        "If you're looking for a tasty hot drink in the middle of winter, choose the chai latte. The combination of cardamom and cinnamon gives a wonderful flavor.",
      ingredients: ["Tea", " Milk", " Ginger", " Cardamom", " Cinnamon"],
      image:
        "https://images.unsplash.com/photo-1578899952107-9c390f1af1b7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNoYWklMjBsYXR0ZXxlbnwwfHwwfHx8MA%3D%3D",
      id: 10,
      howToPrepare:
        "Brew tea, steam milk, and mix with ginger, cardamom, and cinnamon.",
    },
    {
      title: "Matcha Latte",
      description:
        "Matcha latte is a green, healthy coffee drink with finely crushed matcha tea and milk, offering mild sweetness, a unique taste and a mild caffeine kick.",
      ingredients: ["Matcha powder", " Milk", " Sugar"],
      image:
        "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWF0Y2hhJTIwbGF0dGV8ZW58MHx8MHx8fDA%3D",
      id: 11,
      howToPrepare: "Mix matcha powder with steamed milk and sugar.",
    },
    {
      title: "Seasonal Brew",
      description:
        "Seasonal coffee with different flavors such as caramel, fruit and chocolate",
      ingredients: ["Coffee"],
      image:
        "https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTg1fHxibGFjayUyMGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D",
      id: 12,
      howToPrepare:
        "Brew coffee and mix with seasonal flavors like caramel or chocolate.",
    },
    {
      title: "Black Tea",
      description:
        "Black tea was born in China. It is made from the leaves of a plant called Camellia and can be flavored differently with fruits for example. A nice, warm, tasty and aromatic drink that fits everyday life.",
      ingredients: ["Tea"],
      image:
        "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=60&w=800&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRlYXxlbnwwfHwwfHx8MA%3D%3D",
      id: 13,
      howToPrepare: "Brew tea leaves in hot water and serve.",
    },
    {
      title: "Islatte",
      description:
        "Iced latte is a chilled coffee drink made by mixing espresso and chilled milk. It is served with ice cubes and is also known as cafè latte iced or latte on the rocks.",
      ingredients: ["Espresso", " Milk", " Ice", " Syrup"],
      image:
        "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=60&w=800&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aWNlZCUyMGxhdHRlfGVufDB8fDB8fHww",
      id: 14,
      howToPrepare: "Brew espresso, chill milk, and combine with ice and syrup.",
    },
    {
      title: "Islatte Mocha",
      description:
        "Iced latte Mocha is a combination of latte and mocha, which itself is a combination of chocolate and coffee. It gives cold drink lovers a delicious experience of chocolate and coffee.",
      ingredients: ["Espresso", " Ice", " Milk", " Chocolate"],
      image:
        "https://images.unsplash.com/photo-1536345194441-1557d4f6cd9a?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 15,
      howToPrepare: "Brew espresso, chill milk, mix with chocolate and ice.",
    },
    {
      title: "Affogato",
      description:
        "Affogato is a dessert-style coffee that features a shot of hot espresso poured over a scoop of vanilla ice cream. It's a unique blend of hot and cold with a sweet and bitter taste.",
      ingredients: ["Espresso", " Vanilla ice cream"],
      image:
        "https://images.unsplash.com/photo-1551306574-212cdfe87e2d?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 16,
      howToPrepare: "Pour hot espresso over a scoop of vanilla ice cream.",
    },
    {
      title: "Iced Coffee",
      description:
        "Iced coffee is a chilled version of the classic black coffee, served over ice cubes. It's refreshing and ideal for warm weather.",
      ingredients: ["Coffee", " Ice"],
      image:
        "https://images.unsplash.com/photo-1503599949890-e09b5f97b23e?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 17,
      howToPrepare: "Brew coffee and chill it, then serve over ice.",
    },
    {
      title: "Turkish Coffee",
      description:
        "Turkish coffee is a unique preparation method where finely ground coffee is simmered with water and sugar (optional) in a special pot called a cezve. It's rich and full of flavor.",
      ingredients: ["Coffee", " Water", " Sugar"],
      image:
        "https://images.unsplash.com/photo-1553956432-10350b3c9e5f?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 18,
      howToPrepare:
        "Simmer finely ground coffee with water and sugar in a cezve.",
    },
    {
      title: "Flat White",
      description:
        "The flat white is similar to a latte but with a higher ratio of espresso to milk, giving it a strong coffee flavor and a velvety texture.",
      ingredients: ["Espresso", " Steamed milk"],
      image:
        "https://images.unsplash.com/photo-1599906269144-bd6d2e5eae51?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 19,
      howToPrepare: "Brew espresso, steam milk, and combine both.",
    },
    {
      title: "Nitro Cold Brew",
      description:
        "Nitro cold brew is a cold brew coffee infused with nitrogen, which gives it a creamy texture and a slightly frothy head when served on tap.",
      ingredients: ["Cold brew coffee", " Nitrogen"],
      image:
        "https://images.unsplash.com/photo-1579086611490-fcd88e34d1f3?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 20,
      howToPrepare: "Infuse cold brew coffee with nitrogen and serve chilled.",
    },
    {
      title: "Cortado",
      description:
        "Cortado is a Spanish coffee drink made by combining equal parts espresso and steamed milk, offering a strong yet balanced flavor.",
      ingredients: ["Espresso", " Steamed milk"],
      image:
        "https://images.unsplash.com/photo-1555040509-2f2135cd1ff1?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      id: 21,
      howToPrepare: "Brew espresso and combine with equal parts steamed milk.",
    },
  ];

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(coffeeMenu),
  };
};

