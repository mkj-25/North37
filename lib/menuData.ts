export type MenuItem = {
  name: string;
  price: number;
  isJain?: boolean;
  description?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  hindiLabel: string;
  emoji: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    hindiLabel: "Sab Se Pehle",
    emoji: "🌿",
    items: [
      { name: "Roasted Papad", price: 30 },
      { name: "Fried Papad", price: 30 },
      { name: "Masala Papad", price: 50 },
      { name: "Cheese Masala Papad", price: 70 },
      { name: "Hara Bhara Kabab", price: 180, isJain: true },
      { name: "Aloo Tikki Chaat", price: 90 },
      { name: "Matar Samosa Chaat", price: 90 },
    ],
  },
  {
    id: "kulcha",
    label: "Tandoori Kulche",
    hindiLabel: "तंदूरी Kulche",
    emoji: "🫓",
    items: [
      {
        name: "Aloo Masala Kulcha",
        price: 220,
        description: "Served with Chole, 2 Pc Kulcha, Chutney, Boondi Raita, Salad",
      },
      { name: "Onion Garlic Kulcha", price: 220 },
      { name: "Paneer Masala Kulcha", price: 240, isJain: true },
      { name: "Mirchi Thecha Kulcha", price: 240 },
      { name: "Chur Chur Kulcha", price: 240, isJain: true },
      { name: "Paneer Cheese Kulcha", price: 250, isJain: true },
      { name: "Cheese Onion Garlic Kulcha", price: 250 },
    ],
  },
  {
    id: "paratha",
    label: "P Se Parathe",
    hindiLabel: "प Se Parathe",
    emoji: "🫓",
    items: [
      {
        name: "Aloo Masala Paratha",
        price: 220,
        description: "Served with 9 inch Paratha, Aloo Tamatar Sabji or Dal Makhani, Boondi Raita, Chutney, Salad",
      },
      { name: "Onion Paratha", price: 220 },
      { name: "Methi Paratha", price: 240, isJain: true },
      { name: "Methi Lasooni Paratha", price: 240 },
      { name: "Paneer Masala Paratha", price: 240, isJain: true },
      { name: "Paneer Cheese Paratha", price: 250, isJain: true },
      { name: "Aloo Cheese Paratha", price: 260 },
      { name: "Peri Peri Aloo Cheese Paratha", price: 260 },
      { name: "Cheese Onion Garlic Paratha", price: 260 },
      { name: "Cheesy Cheese Paratha", price: 260, isJain: true },
    ],
  },
  {
    id: "roti",
    label: "Roti Ki Tokri",
    hindiLabel: "Roti की Tokri",
    emoji: "🌾",
    items: [
      { name: "Roti", price: 30 },
      { name: "Butter Roti", price: 40 },
      { name: "Tandoori Lacha Paratha", price: 60 },
      { name: "Naan", price: 60 },
      { name: "Butter Naan", price: 70 },
      { name: "Cheese Garlic Butter Naan", price: 90 },
    ],
  },
  {
    id: "kadhai",
    label: "Kadhai Sabziyaan",
    hindiLabel: "Kadhai सब्जियां",
    emoji: "🥘",
    items: [
      { name: "Aloo Tamatar Sabji", price: 179 },
      { name: "Chana Masala", price: 179 },
      { name: "Shev Bhaji", price: 189 },
      { name: "Veg Kolhapuri", price: 189, isJain: true },
      { name: "Veg Hariyali", price: 189 },
      { name: "Malai Kofta", price: 199 },
    ],
  },
  {
    id: "paneer",
    label: "Paneer-e-Khaas",
    hindiLabel: "Paneer - ए - Khaas",
    emoji: "🧀",
    items: [
      { name: "Palak Paneer", price: 210 },
      { name: "Paneer Do Pyaza", price: 220 },
      { name: "Paneer Butter Masala", price: 220, isJain: true },
      { name: "Kadhai Paneer", price: 230, isJain: true },
      { name: "Paneer Tikka Masala", price: 240, isJain: true },
      { name: "Paneer Bhurji", price: 230, isJain: true },
    ],
  },
  {
    id: "dal",
    label: "Desi Daale",
    hindiLabel: "Desi दालें",
    emoji: "🫕",
    items: [
      { name: "Dal Fry", price: 160, isJain: true },
      { name: "Dal Tadka", price: 170, isJain: true },
      { name: "Dal Makhani", price: 180, isJain: true },
      { name: "Rajma", price: 180 },
      { name: "Kadi Pakoda", price: 180 },
    ],
  },
  {
    id: "rice",
    label: "Chawal Shawal",
    hindiLabel: "चावल Shawal",
    emoji: "🍚",
    items: [
      { name: "Plain Steam Rice", price: 140 },
      { name: "Jeera Rice", price: 160 },
      { name: "Veg Pulao (White) with Gravy", price: 170, isJain: true },
      { name: "Tawa Pulao With Raita", price: 170, isJain: true },
      { name: "Paneer Tawa Pulao With Raita", price: 190, isJain: true },
      { name: "Veg Biryani with Gravy", price: 220, isJain: true },
      { name: "Veg Paneer Tikka Biryani", price: 240 },
    ],
  },
  {
    id: "thali",
    label: "Special Thali's",
    hindiLabel: "North ३७ Special Thali's",
    emoji: "🍛",
    items: [
      {
        name: "Amritsari Kulcha Thali",
        price: 330,
        isJain: true,
        description: "Shahi Paneer, Chole, Dal Makhani, 2 Kulchas, Jeera Rice, Boondi Raita, Papad, Salad, Sweet",
      },
      {
        name: "North Di Thali",
        price: 270,
        description: "Shahi Paneer, Special Subji, Dal Fry, Roti or Naan, Jeera Rice, Boondi Raita, Papad, Salad, Sweet",
      },
      {
        name: "Ghar ki Thali",
        price: 199,
        description: "Aloo Tamatar, Chole, Dal Fry, 2 Roti, Rice, Salad, Papad",
      },
      {
        name: "Chole Bhature",
        price: 160,
        isJain: true,
        description: "Chole, 2 Bhatura, Chutney, Salad",
      },
      {
        name: "North 37 Pav Bhaji Thali",
        price: 220,
        isJain: true,
        description: "Bhaji, 2 pc Pav, Tawa Pulao, Raita, Salad, Papad — Available after 4 PM",
      },
    ],
  },
  {
    id: "oye",
    label: "Oye Hoye @139",
    hindiLabel: "Oye Hoye @ 139/-",
    emoji: "⭐",
    items: [
      { name: "Pav Bhaji", price: 139, isJain: true },
      { name: "Daal Chawal", price: 139, isJain: true },
      { name: "Chole Chawal", price: 139, isJain: true },
      { name: "Rajma Chawal", price: 139 },
      { name: "Kadi Pakoda Chawal", price: 139 },
      { name: "Special Dal Makhani Chawal", price: 139, isJain: true },
    ],
  },
  {
    id: "beverages",
    label: "Thand Rakh",
    hindiLabel: "ठंड Rakh",
    emoji: "🥤",
    items: [
      { name: "Chaas", price: 40 },
      { name: "Plain Lassi", price: 60 },
      { name: "Rose Lassi", price: 70 },
      { name: "Dry Fruit Lassi", price: 90 },
      { name: "Cold Coffee", price: 60 },
    ],
  },
  {
    id: "sweets",
    label: "Mitha Mantra",
    hindiLabel: "मिठा Mantra",
    emoji: "🍮",
    items: [
      { name: "Gulab Jamun", price: 70 },
      { name: "Anjeer Rabadi", price: 90 },
      { name: "Gulkand Rabadi", price: 90 },
      { name: "Gulab Jamun with Ice Cream", price: 100 },
    ],
  },
  {
    id: "extras",
    label: "Extras",
    hindiLabel: "Extra",
    emoji: "➕",
    items: [
      { name: "Curd", price: 39 },
      { name: "Daal Wati", price: 39 },
      { name: "Sabji Wati", price: 49 },
      { name: "Paneer Sabzi Wati", price: 69 },
      { name: "Single Bhatura", price: 49 },
      { name: "Half Jeera Rice", price: 69 },
      { name: "Single Paav", price: 20 },
      { name: "Jodi Paav", price: 40 },
    ],
  },
];
