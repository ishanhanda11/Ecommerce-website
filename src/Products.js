const products = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    price: 1599,
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg",
    description:
      "Apple's flagship smartphone with A19 Pro chip, 48MP triple camera system, and premium design with exceptional battery life."
  },
  {
    id: 2,
    name: "PlayStation 5",
    price: 499,
    image:"https://m.media-amazon.com/images/I/619BkvKW35L._SL1500_.jpg",
    description:
      "Sony's next-gen console featuring ultra-fast SSD, ray tracing, and immersive 4K gaming experience."
  },
  {
    id: 3,
    name: "NVIDIA RTX 4070",
    price: 599,
    image: "https://cdn.arstechnica.net/wp-content/uploads/2023/04/IMG_0984-2048x1366.jpeg",
    description:
      "Powerful GPU based on Ada Lovelace architecture, ideal for high-end gaming with ray tracing and DLSS 3."
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: 59,
    image: "https://m.media-amazon.com/images/I/61mpMH5TzkL._SL1500_.jpg",
    description:
      "High precision RGB gaming mouse with customizable DPI, ergonomic design, and ultra-fast response time."
  },
  {
    id: 5,
    name: "4K Monitor",
    price: 349,
    image: "https://m.media-amazon.com/images/I/81QpkIctqPL._SL1500_.jpg",
    description:
      "Ultra HD 4K monitor with vibrant colors, high refresh rate, and slim bezel design for gaming and productivity."
  }
];

export function getProduct(){
    return products;
};