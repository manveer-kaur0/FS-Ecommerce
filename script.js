const products = [
  // Cameras
  { name: "Nikon Z50", price: 83790, rating: 4.8, category: "Cameras", image: "./images/nikonz50.jpg" },
  { name: "DJI Pocket 3", price: 60990, rating: 4.8, category: "Cameras", image: "./images/djipoc3.jpg" },
  { name: "Canon R100", price: 44490, rating: 4.5, category: "Cameras", image: "./images/canonr100.jpg" },
  { name: "Canon 1500D", price: 42990, rating: 4.4, category: "Cameras", image: "./images/canon1500d.jpg" },
  { name: "GoPro Hero 7", price: 25190, rating: 4.3, category: "Cameras", image: "./images/gopro.jpg" },
  // Sneakers
  { name: "Puma Palermo", price: 6999, rating: 4.7, category: "Sneakers", image: "./images/pumapalermo.jpg" },
  { name: "Puma Calit", price: 4499, rating: 4.4, category: "Sneakers", image: "./images/pumaaclit.jpg" },
  { name: "Converse All Star", price: 5999, rating: 4.5, category: "Sneakers", image: "./images/converse.jpg" },
  { name: "Nike Air Max 90", price: 9995, rating: 4.7, category: "Sneakers", image: "./images/airmax90.jpg" },
  { name: "Nike Air Max Plus", price: 16995, rating: 4.6, category: "Sneakers", image: "./images/airmaxplus.jpg" },
  // Books
  { name: "It Ends With Us", price: 346, rating: 4.8, category: "books", image: "./images/itendswus.jpg" },
  { name: "Subconscious Mind", price: 149, rating: 4.7, category: "books", image: "./images/submind.png" },
  { name: "I Cannot Say Goodbye", price: 266, rating: 4.4, category: "books", image: "./images/cantsaygb.jpg" },
  { name: "Frankenstein", price: 199, rating: 4.3, category: "books", image: "./images/frankenstein.jpg" },
  { name: "Atomic Habits", price: 499, rating: 4.6, category: "books", image: "./images/atomichabits.jpg" },
  // Fruits
  { name: "Mango", price: 66, rating: 4.5, category: "fruits", image: "./images/mango4.jpg" },
  { name: "Banana", price: 50, rating: 4.2, category: "fruits", image: "./images/banana.jpg" },
  { name: "Apple", price: 150, rating: 4.4, category: "fruits", image: "./images/apple.jpg" },
  { name: "Grapes", price: 120, rating: 4.3, category: "fruits", image: "./images/grapes.jpg" },
  { name: "Orange", price: 80, rating: 4.1, category: "fruits", image: "./images/oranges.jpg" },
  // Jewellery
  { name: "Sapphire ring", price: 944, rating: 4.0, category: "jewellery", image: "./images/sapphire ring.jpg" },
  { name: "Bangles", price: 699, rating: 4.1, category: "jewellery", image: "./images/bangles.jpg" },
  { name: "22K Gold Necklace", price: 298904, rating: 4.8, category: "jewellery", image: "./images/goldneck.jpg" },
  { name: "Diamond Earrings", price: 26675, rating: 4.6, category: "jewellery", image: "./images/earring.jpg" },
  { name: "Pearl Choker", price: 8360, rating: 4.4, category: "jewellery", image: "./images/peaarlchoker.jpg" }
];

const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");

function displayProducts(list) {
  productGrid.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="card-content">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price}</p>
        <p>Rating: ${product.rating}</p>
        <p>Category: ${product.category}</p>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

function applyFilters() {
  let filtered = [...products];

  const category = categoryFilter.value;
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  const sort = sortOption.value;
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name-desc") filtered.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "rating-asc") filtered.sort((a, b) => a.rating - b.rating);
  if (sort === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);

  displayProducts(filtered);
}

categoryFilter.addEventListener("change", applyFilters);
sortOption.addEventListener("change", applyFilters);

displayProducts(products);
