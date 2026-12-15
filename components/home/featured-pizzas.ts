export type FeaturedPizza = {
  id: string
  name: string
  description: string
  image: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  deliveryTime: string
  isVeg: boolean
  badge?: string
  categories: string[]
  vendorName?: string
  isAvailable?: boolean
  location?: string
}

export const FEATURED_CATEGORIES = [
  { value: "all", label: "All pizzas" },
  { value: "bestseller", label: "Bestsellers" },
  { value: "veggie", label: "Veggie" },
  { value: "spicy", label: "Spicy" },
  { value: "special", label: "Chef specials" },
] as const

const image = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=1200&auto=format&fit=crop`

export const FEATURED_PIZZAS: FeaturedPizza[] = [
  {
    id: "molten-cheese-pull",
    name: "Molten cheese pull",
    description:
      "Low-moisture mozzarella over San Marzano tomato sauce on a leopard-spotted crust.",
    image: image("1565299624946-b28f40a0ae38"),
    price: 12.99,
    oldPrice: 15.99,
    rating: 4.9,
    reviews: 2314,
    deliveryTime: "25–35 min",
    isVeg: true,
    badge: "Bestseller",
    categories: ["bestseller", "veggie"],
  },
  {
    id: "wood-fired-margherita",
    name: "Wood-fired margherita",
    description:
      "Fior di latte, fresh basil and cold-pressed olive oil, fired at 450 degrees.",
    image: image("1574071318508-1cdbab80d002"),
    price: 11.99,
    rating: 4.8,
    reviews: 1876,
    deliveryTime: "20–30 min",
    isVeg: true,
    categories: ["bestseller", "veggie"],
  },
  {
    id: "smoky-pepperoni-hot-honey",
    name: "Smoky pepperoni & hot honey",
    description:
      "Cup-and-char pepperoni finished with chilli honey and smoked mozzarella.",
    image: image("1604382354936-07c5d9983bd3"),
    price: 14.99,
    oldPrice: 17.99,
    rating: 4.9,
    reviews: 3102,
    deliveryTime: "25–35 min",
    isVeg: false,
    badge: "Bestseller",
    categories: ["bestseller", "spicy"],
  },
  {
    id: "diavola-oven-special",
    name: "Diavola oven special",
    description:
      "Spicy salami, Calabrian chilli and red onion straight from the wood oven.",
    image: image("1585238342024-78d387f4a707"),
    price: 15.99,
    rating: 4.7,
    reviews: 964,
    deliveryTime: "30–40 min",
    isVeg: false,
    badge: "Spicy",
    categories: ["spicy", "special"],
  },
  {
    id: "double-pepperoni",
    name: "Double pepperoni",
    description:
      "Two rows of pepperoni, oregano and a garlicky tomato base on hand-stretched dough.",
    image: image("1628840042765-356cda07504e"),
    price: 16.99,
    rating: 4.8,
    reviews: 1420,
    deliveryTime: "25–35 min",
    isVeg: false,
    categories: ["special"],
  },
  {
    id: "garden-veggie",
    name: "Garden veggie",
    description:
      "Roasted peppers, red onion, sweet corn and basil pesto on a whole-grain crust.",
    image: image("1593560708920-61dd98c46a4e"),
    price: 13.99,
    oldPrice: 15.49,
    rating: 4.6,
    reviews: 731,
    deliveryTime: "20–30 min",
    isVeg: true,
    badge: "New",
    categories: ["veggie", "special"],
  },
]
