import laptop from "../assets/laptop.png";
import phone from "../assets/phone.jpeg";
import headphone from "../assets/headphone.jpeg";
import watch from "../assets/watch.jpeg";
import tshirt from "../assets/tshirt.jpeg";
import shoe from "../assets/shoe.jpeg";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    oldPrice: 65000,
    rating: 4.5,
    stock: "In Stock",
    category: "Electronics",
    image: laptop,
  },
  {
    id: 2,
    name: "Smart Phone",
    price: 25000,
    oldPrice: 30000,
    rating: 4.4,
    stock: "In Stock",
    category: "Electronics",
    image: phone,
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    oldPrice: 2800,
    rating: 4.7,
    stock: "In Stock",
    category: "Accessories",
    image: headphone,
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 3500,
    oldPrice: 4500,
    rating: 4.2,
    stock: "Only 2 Left",
    category: "Watches",
    image: watch,
  },
  {
    id: 5,
    name: "T-Shirt",
    price: 800,
    oldPrice: 1200,
    rating: 4.3,
    stock: "In Stock",
    category: "Fashion",
    image: tshirt,
  },
  {
    id: 6,
    name: "Shoes",
    price: 3000,
    oldPrice: 4200,
    rating: 4.6,
    stock: "In Stock",
    category: "Fashion",
    image: shoe,
  },
];

export default products;