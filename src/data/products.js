import hoodie from "../assets/products/hoodie.jpg";
import jacket from "../assets/products/jacket.jpg";
import sneakers from "../assets/products/sneakers.jpg";
import tshirt from "../assets/products/tshirt.jpg";
import jeans from "../assets/products/jeans.jpg";
import bag from "../assets/products/bag.jpg";
import watch from "../assets/products/watch.jpg";
import glasses from "../assets/products/glasses.jpg";
import Women1 from "../assets/products/Women1.jpg";
import Women2 from "../assets/products/Women2.jpg";
import shoe1 from "../assets/products/shoe1.jpg";
import shoe2 from "../assets/products/shoe2.jpg";
import travelBackpack from "../assets/categories/accessories.jpg";

const products = [
  {
    id: 1,
    name: "Premium Hoodie",
    price: 89,
    image: hoodie,
    images: [hoodie, hoodie, hoodie],
    category: "Men",
    rating: 5,
    description:
      "Premium heavyweight cotton hoodie designed for everyday comfort and style.",
    colors: ["Black", "Gray", "White"],
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
  },
  {
    id: 2,
    name: "Leather Jacket",
    price: 149,
    image: jacket,
    images: [jacket, jacket, jacket],
    category: "Men",
    rating: 5,
    description:
      "Luxury leather jacket crafted with premium materials for a timeless look.",
    colors: ["Black", "Brown"],
    sizes: ["M", "L", "XL"],
    stock: 10,
  },
  {
    id: 3,
    name: "Classic Sneakers",
    price: 120,
    image: sneakers,
    images: [sneakers, sneakers, sneakers],
    category: "Shoes",
    rating: 5,
    description:
      "Comfortable sneakers suitable for everyday wear.",
    colors: ["White", "Black"],
    sizes: ["40", "41", "42", "43", "44"],
    stock: 18,
  },
  {
    id: 4,
    name: "Oversized T-Shirt",
    price: 55,
    image: tshirt,
    images: [tshirt, tshirt, tshirt],
    category: "Women",
    rating: 4,
    description:
      "Soft oversized t-shirt with a relaxed fit.",
    colors: ["White", "Pink", "Black"],
    sizes: ["S", "M", "L"],
    stock: 25,
  },
  {
    id: 5,
    name: "Slim Fit Jeans",
    price: 79,
    image: jeans,
    images: [jeans, jeans, jeans],
    category: "Men",
    rating: 5,
    description:
      "Stretch denim jeans with a modern slim fit.",
    colors: ["Blue", "Black"],
    sizes: ["30", "32", "34", "36"],
    stock: 15,
  },
  {
    id: 6,
    name: "Luxury Handbag",
    price: 180,
    image: bag,
    images: [bag, bag, bag],
    category: "Accessories",
    rating: 5,
    description:
      "Elegant handbag made with premium leather.",
    colors: ["Black", "Beige"],
    sizes: ["One Size"],
    stock: 8,
  },
  {
    id: 7,
    name: "Minimal Watch",
    price: 230,
    image: watch,
    images: [watch, watch, watch],
    category: "Accessories",
    rating: 5,
    description:
      "Minimal stainless steel watch with premium finish.",
    colors: ["Silver", "Gold"],
    sizes: ["One Size"],
    stock: 12,
  },
  {
    id: 8,
    name: "Designer Sunglasses",
    price: 95,
    image: glasses,
    images: [glasses, glasses, glasses],
    category: "Accessories",
    rating: 4,
    description:
      "Modern sunglasses with UV protection.",
    colors: ["Black"],
    sizes: ["One Size"],
    stock: 14,
  },
  {
    id: 9,
    name: "Cool Attire",
    price: 55,
    image: Women1,
    images: [Women1, Women1, Women1],
    category: "Women",
    rating: 5,
    description:
      "Elegant outfit designed for modern women.",
    colors: ["Pink", "White"],
    sizes: ["S", "M", "L"],
    stock: 22,
  },
  {
    id: 10,
    name: "Cool Outfits",
    price: 50,
    image: Women2,
    images: [Women2, Women2, Women2],
    category: "Women",
    rating: 5,
    description:
      "Fashion-forward outfit for every occasion.",
    colors: ["Blue", "Cream"],
    sizes: ["S", "M", "L"],
    stock: 20,
  },
  {
    id: 11,
    name: "Air Product",
    price: 40,
    image: shoe1,
    images: [shoe1, shoe1, shoe1],
    category: "Shoes",
    rating: 5,
    description:
      "Lightweight sports shoe built for comfort.",
    colors: ["White", "Red"],
    sizes: ["40", "41", "42", "43"],
    stock: 18,
  },
  {
    id: 12,
    name: "Nice Sneakers",
    price: 40,
    image: shoe2,
    images: [shoe2, shoe2, shoe2],
    category: "Shoes",
    rating: 5,
    description:
      "Stylish sneakers with premium cushioning.",
    colors: ["Black", "Gray"],
    sizes: ["40", "41", "42", "43", "44"],
    stock: 15,
  },
  {
    id: 13,
    name: "Canvas Travel Backpack",
    price: 88,
    image: travelBackpack,
    images: [travelBackpack, travelBackpack, travelBackpack],
    category: "Accessories",
    rating: 5,
    description:
      "A lightweight canvas backpack with roomy storage for daily commutes and weekend plans.",
    colors: ["Tan", "Black"],
    sizes: ["One Size"],
    stock: 16,
  },
];

export default products;