import fresh from "../../assets/images/products/fresh-curry-leaves.png";
import powder from "../../assets/images/products/curry-leaf-powder.png";
import dried from "../../assets/images/products/dried-curry-leaves.png";
import seeds from "../../assets/images/products/curry-leaf-seeds.png";
import plant from "../../assets/images/products/curry-leaf-plant.png";
import bulk from "../../assets/images/products/bulk-export-pack.png";

const products = [
  {
    id: 1,
    name: "Fresh Curry Leaves",
    category: "Fresh",
    image: fresh,
    description: "Freshly harvested premium quality curry leaves.",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Curry Leaf Powder",
    category: "Powder",
    image: powder,
    description: "Premium curry leaf powder with rich aroma.",
    tag: "New",
  },
  {
    id: 3,
    name: "Dried Curry Leaves",
    category: "Dry",
    image: dried,
    description: "Naturally dried curry leaves.",
    tag: "Organic",
  },
  {
    id: 4,
    name: "Curry Leaf Seeds",
    category: "Seeds",
    image: seeds,
    description: "Healthy curry leaf seeds for farming.",
    tag: "Premium",
  },
  {
    id: 5,
    name: "Curry Leaf Plant",
    category: "Plant",
    image: plant,
    description: "Healthy live curry leaf plant.",
    tag: "Popular",
  },
  {
    id: 6,
    name: "Bulk Export Pack",
    category: "Export",
    image: bulk,
    description: "Premium export packaging for global markets.",
    tag: "Export",
  },
];

export default products;