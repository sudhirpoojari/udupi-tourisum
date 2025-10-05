// FoodPage.jsx

import React from "react";


// You could also fetch this JSON from an API or file
const foodData = {
  pageTitle: "Cuisines of Udupi",
  pageDescription: "Experience the Unique and Timeless Flavors of Udupi",
  items: [
     {
      "id": "kori-rotti",
      "name": "Kori Rotti",
      "description": "Kori Rotti is among the most favourite traditional delicacies of Tulunadu region. “Kori” means Chicken in Tulu and “Rotti” is crispy rice wafers easily available in local stores in Udupi. To enjoy this dish, the chicken gravy is poured on rotti and rice wafers are soaked and eaten while still crispy. The flavorful chicken gravy with rich coconut mixed with rotti makes it a delightful combination.",
      "image": "https://www.udupitourism.com/path/to/kori-rotti.jpg",
      "categories": ["non-vegetarian", "rice", "traditional"],
      "bestServedWith": ["gravy", "crispy rice wafers"]
    },
    {
      "id": "masala-dosa",
      "name": "Masala Dosa",
      "description": "Masala dosa is a dish of South India. It is a type of dosa originating in the town of Udupi, Karnataka. While there is variation in the recipe from town to town the basic recipe typically starts with a fermented batter of parboiled rice, poha, and various legumes (black gram, pigeon peas, chickpeas), and incorporates various spices for flavour, such as fenugreek and dry red chilli. Traditionally served with potato curry, chutneys, and sambar, it is a common breakfast item in South India, though it can also be found in many other parts of the country and overseas.",
      "image": "https://www.udupitourism.com/path/to/masala-dosa.jpg",
      "categories": ["vegetarian", "breakfast", "dosa"],
      "bestServedWith": ["potato curry", "chutneys", "sambar"]
    },
    {
      "id": "ghee-roast",
      "name": "Ghee Roast",
      "description": "Ghee Roast is popular Udupi dish made by slow-cooking marinated meat (like chicken or lamb) or vegetables in ghee (clarified butter) with aromatic spices. The spices typically include red chili, coriander, cumin, and garam masala, which are enhanced by the richness of ghee. The dish is known for its deep, caramelized flavor and is often served with rice, naan, or chapati.",
      "image": "https://www.udupitourism.com/path/to/ghee-roast.jpg",
      "categories": ["rich", "spicy", "traditional"],
      "bestServedWith": ["rice", "naan", "chapati"]
    },
    {
      "id": "kori-sukka",
      "name": "Kori Sukka / Chicken Sukka",
      "description": "Kori Sukka, also known as Chicken Sukka, is a popular Udupi dish celebrated for its rich flavors and unique preparation. Made with tender chicken cooked in a blend of roasted coconut, aromatic spices, and traditional masala, it offers a burst of coastal Karnataka flavors. Often served with neer dosa or rice, this dish is a must-try for food lovers exploring Udupi's culinary heritage.",
      "image": "https://www.udupitourism.com/path/to/kori-sukka.jpg",
      "categories": ["non-vegetarian", "coastal", "spicy"],
      "bestServedWith": ["neer dosa", "rice"]
    },
    {
      "id": "marwai-sukka",
      "name": "Marwai Sukka / Clam Sukka",
      "description": "Marwai Sukka, also known as Clam Sukka, is a beloved seafood delicacy from Udupi district. This dish features fresh clams cooked with grated coconut, aromatic spices, and a hint of tamarind, creating a perfect balance of flavors. Often enjoyed with neer dosa or rice, Marwai Sukka highlights Udupi’s coastal cuisine and its mastery of blending traditional spices with fresh seafood.",
      "image": "https://www.udupitourism.com/path/to/marwai-sukka.jpg",
      "categories": ["seafood", "traditional", "spicy"],
      "bestServedWith": ["neer dosa", "rice"]
    },
    {
      "id": "neer-dosa",
      "name": "Neer Dosa",
      "description": "Neer Dose is a coastal Karnataka delicacy. Neer Dose literally translates to ‘Water Dosa’. Neer Dose is a dosa variant made out of batter made from soaked rice (no fermentation unlike regular Dosa or Idli). After a few hours of soaking, rice is grounded to make Neer Dose batter. A bit of salt is added for taste. Neer dose is often served with Jaggery + Coconut Gratings or vegetable curries and chutney. Non-vegetarian dishes such as Chicken Gravy can be opted as a great accompaniment with Neer dose.",
      "image": "https://www.udupitourism.com/path/to/neer-dosa.jpg",
      "categories": ["breakfast", "rice", "light"],
      "bestServedWith": ["jaggery + coconut", "vegetable curry", "chutney"]
    },
    {
      "id": "golibaje",
      "name": "Golibaje",
      "description": "Golibaje is a beloved snack from the coastal region of Karnataka, especially Udupi and Mangalore. Made from urad dal (black gram) batter, it is seasoned with spices like green chilies, ginger, curry leaves, and sometimes coconut. The batter is soaked, ground, and fermented to enhance its flavor. To prepare Golibaje, small portions of the batter are deep-fried until golden and crispy on the outside, while staying soft and fluffy on the inside. This delicious treat is typically served with coconut chutney or sambar.",
      "image": "https://www.udupitourism.com/path/to/golibaje.jpg",
      "categories": ["snack", "fried", "vegetarian"],
      "bestServedWith": ["coconut chutney", "sambar"]
    },
    {
      "id": "akki-pundi",
      "name": "Rice Balls / Akki Pundi",
      "description": "Rice Balls / Akki Pundi is one of the healthy delicacies from the Udupi and Mangalore region made specifically for the morning breakfast. It is typically served with coconut chutney but tastes great when served with spicy chutney or any veg/nonveg curry. It requires little effort in making the food which can be served later. So it makes its entry to the top list of easy breakfast items.",
      "image": "https://www.udupitourism.com/path/to/akki-pundi.jpg",
      "categories": ["breakfast", "healthy", "rice"],
      "bestServedWith": ["coconut chutney", "spicy chutney", "veg curry", "nonveg curry"]
    },
    {
      "id": "moode",
      "name": "Moode / Rice Pancake",
      "description": "Moode (Rice Pancake) is a traditional dish from the Udupi. It is a type of savory steamed rice cake, often prepared using rice flour, grated coconut, and spices. The dough is shaped into small discs and steamed, resulting in a soft, spongy texture. Moode is typically served with chutney or sambar and is commonly enjoyed for breakfast or as a snack.",
      "image": "https://www.udupitourism.com/path/to/moode.jpg",
      "categories": ["steamed", "snack", "traditional"],
      "bestServedWith": ["chutney", "sambar"]
    },
    {
      "id": "patrode",
      "name": "Patrode",
      "description": "Patrode is a traditional dish from Coastal Karnataka made using colocasia leaves (Kesuvina Ele). The leaves are layered with a mixture of rice flour, urad dal, spices, tamarind, and jaggery. These layers are rolled and steamed to create a flavorful, unique dish. The dish has a naturally sour taste, which is balanced with the sweetness of jaggery. It can be enjoyed either in its rolled form or as a crushed dish.",
      "image": "https://www.udupitourism.com/path/to/patrode.jpg",
      "categories": ["traditional", "vegetarian", "leaf-based"],
      "bestServedWith": ["as is", "side chutney"]
    },
    {
      "id": "buns",
      "name": "Udupi-Mangalore Buns",
      "description": "Udupi-Mangalore Buns is a deep-fried bread originating from the Udupi-Mangalore region of Karnataka, India, and part of Udupi cuisine. The buns are mildly sweet, soft fluffy puris with all purpose flour and banana being the main ingredients. Usually served with a spicy coconut chutney and sambar, they are also eaten without any accompaniment.",
      "image": "https://www.udupitourism.com/path/to/buns.jpg",
      "categories": ["bread", "snack", "sweet"],
      "bestServedWith": ["spicy coconut chutney", "sambar"]
    }
    // … (the items from JSON above) …
  ]
};

export default function FoodPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">{foodData.pageTitle}</h1>
        <p className="mt-2 text-gray-600">{foodData.pageDescription}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {foodData.items.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
            <div className="h-48 bg-gray-200 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <h2 className="text-xl font-semibold text-gray-800">{item.name}</h2>
              <p className="text-gray-600 text-sm mt-2 flex-grow">{item.description}</p>

              <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                  {item.categories.map((cat) => (
                    <span
                      key={cat}
                      className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {item.bestServedWith && item.bestServedWith.length > 0 && (
                <div className="mt-3 text-sm">
                  <span className="font-semibold">Best served with: </span>
                  {item.bestServedWith.join(", ")}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
