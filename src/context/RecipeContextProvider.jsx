import { createContext, useEffect, useState } from "react";
import { nanoid } from "nanoid";

export const RecipeContext = createContext(null);

const initialData = [
  {
    id: nanoid(),
    chef: "Home Cook",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop",
    title: "Paneer Butter Masala",
    category: "dinner",
    description: "A creamy tomato-based curry with soft paneer cubes.",
    ingredients: "Paneer, Butter, Tomato puree, Cream, Onion, Garlic, Ginger, Garam masala, Salt",
    instructions: "Saute onions and garlic, add tomato puree and spices, cook paneer in gravy, add cream and simmer",
  },
  {
    id: nanoid(),
    chef: "Food Lover",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop",
    title: "Vegetable Biryani",
    category: "lunch",
    description: "Aromatic basmati rice cooked with mixed vegetables and spices.",
    ingredients: "Basmati rice, Carrot, Beans, Peas, Onion, Yogurt, Biryani masala, Mint, Oil",
    instructions: "Saute vegetables and spices, layer with cooked rice, steam on low heat until fragrant",
  },
  {
    id: nanoid(),
    chef: "Kitchen Explorer",
    image: "https://holycowvegan.net/wp-content/uploads/2025/11/chole-bhature-4.jpg",
    title: "Chole Bhature",
    category: "lunch",
    description: "Spicy chickpea curry served with deep fried fluffy bread.",
    ingredients: "Chickpeas, Onion, Tomato, Ginger, Garlic, Chole masala, Flour, Oil, Salt",
    instructions: "Cook chickpeas with masala gravy, prepare dough, fry bhature, serve hot",
  },
  {
    id: nanoid(),
    chef: "Home Cook",
    image: "https://beextravegant.com/wp-content/uploads/2021/08/Palak-paneer-7-edited.jpg",
    title: "Palak Paneer",
    category: "dinner",
    description: "Spinach puree cooked with paneer cubes and mild spices.",
    ingredients: "Spinach, Paneer, Onion, Garlic, Ginger, Green chili, Cream, Garam masala",
    instructions: "Blanch spinach and blend, cook onion masala, add puree and paneer, simmer with cream",
  },
  {
    id: nanoid(),
    chef: "Recipe Sharer",
    image: "https://www.cookwithkushi.com/wp-content/uploads/2021/03/Best_aloo_paratha_mashed_potato_flatbread.jpg",
    title: "Aloo Paratha",
    category: "breakfast",
    description: "Whole wheat stuffed flatbread filled with spicy mashed potatoes.",
    ingredients: "Wheat flour, Potatoes, Green chili, Coriander, Garam masala, Butter, Salt",
    instructions: "Prepare potato stuffing, stuff into dough balls, roll and cook on tawa with butter",
  },
  {
    id: nanoid(),
    chef: "Food Lover",
    image: "https://www.maggi.in/sites/default/files/srh_recipes/5f1439c480c484bacc2fcc13ac018173.jpg",
    title: "Vegetable Upma",
    category: "breakfast",
    description: "A quick South Indian semolina dish with vegetables.",
    ingredients: "Semolina, Carrot, Peas, Mustard seeds, Curry leaves, Onion, Oil, Salt",
    instructions: "Roast semolina, saute vegetables and spices, add water and cook with semolina",
  },
  {
    id: nanoid(),
    chef: "Kitchen Explorer",
    image: "https://www.secondrecipe.com/wp-content/uploads/2017/08/rajma-chawal-1.jpg",
    title: "Rajma Chawal",
    category: "lunch",
    description: "Kidney beans cooked in spicy gravy served with rice.",
    ingredients: "Rajma, Onion, Tomato, Ginger, Garlic, Garam masala, Rice, Salt",
    instructions: "Cook rajma, prepare onion tomato gravy, mix and simmer, serve with rice",
  },
  {
    id: nanoid(),
    chef: "Recipe Sharer",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/gobi-manchurian-cauliflower-manchurian.jpg",
    title: "Gobi Manchurian",
    category: "snack",
    description: "Crispy cauliflower tossed in spicy Indo-Chinese sauce.",
    ingredients: "Cauliflower, Corn flour, Garlic, Soy sauce, Chili sauce, Spring onion, Oil",
    instructions: "Fry battered cauliflower, saute garlic and sauces, toss cauliflower in sauce",
  },
  {
    id: nanoid(),
    chef: "Home Cook",
    image: "https://c.ndtvimg.com/2022-08/u4rmgp8o_kheer_625x300_10_August_22.png",
    title: "Kheer",
    category: "dessert",
    description: "Traditional Indian rice pudding with milk and cardamom.",
    ingredients: "Rice, Milk, Sugar, Cardamom, Almonds, Cashews, Raisins",
    instructions: "Cook rice in milk until thick, add sugar and cardamom, garnish with nuts",
  },
];

const RecipeContextProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem("recipes");
      if (stored) {
        const parsed = JSON.parse(stored);
        const clean = Array.isArray(parsed) ? parsed.filter(Boolean) : [];
        return clean.length > 0 ? clean : initialData;
      }
      return initialData;
    } catch {
      localStorage.removeItem("recipes");
      return initialData;
    }
  });

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(data.filter(Boolean)));
  }, [data]);

  return (
    <RecipeContext.Provider value={{ data, setData }}>
      {children}
    </RecipeContext.Provider>
  );
};

export default RecipeContextProvider;