
const categoryContainer = document.getElementById("categories");
const plantsContainer = document.getElementById("plants");
const cartList = document.getElementById("cart-list");
const totalPriceEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
let cart = [];

const showSpinner = () => {
  plantsContainer.innerHTML = `
    <div class="col-span-3 flex justify-center items-center py-10">
      <div class="animate-spin h-10 w-10 border-4 border-green-400 border-t-transparent rounded-full"></div>
    </div>`;
};

async function loadCategories() {
  try {
    const res = await fetch("https://openapi.programming-hero.com/api/categories");
    const data = await res.json();
    categoryContainer.innerHTML = "";

    data.categories.forEach(cat => {
      const li = document.createElement("li");
      li.innerHTML = `
        <button data-id="${cat.id}" class="block w-full text-left px-3 py-2 rounded hover:bg-green-200 transition">
          ${cat.category_name}
        </button>`;
      categoryContainer.appendChild(li);
    });

    categoryContainer.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        setActiveCategory(btn);
        loadCategory(btn.dataset.id);
      });
    });

  } catch (err) {
    console.error("Failed to load categories", err);
    categoryContainer.innerHTML = `<li class="text-red-500">Failed to load categories</li>`;
  }
}

function setActiveCategory(button) {
  categoryContainer.querySelectorAll("button").forEach(btn => btn.classList.remove("bg-green-300"));
  button.classList.add("bg-green-300");
}

async function loadCategory(id) {
  showSpinner();
  try {
    const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`);
    const data = await res.json();
    displayPlants(data.plants || []);
  } catch (err) {
    console.error("Failed to load plants", err);
    plantsContainer.innerHTML = `<p class="text-center col-span-3 text-red-500">Failed to load plants</p>`;
  }
}

function displayPlants(plants) {
  plantsContainer.innerHTML = "";

  if (!plants.length) {
    plantsContainer.innerHTML = `<p class="text-center col-span-3 text-gray-500">No plants found</p>`;
    return;
  }

  plants.forEach(plant => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-4 flex flex-col";
    card.innerHTML = `
      <img src="${plant.image}" alt="${plant.name}" class="rounded-lg mb-4 h-40 w-full object-cover">
      <h3 class="text-lg font-bold text-gray-800 cursor-pointer" data-id="${plant.id}">${plant.name}</h3>
      <p class="text-sm text-gray-600 mt-1">${plant.description}</p>
      <p class="text-xs text-green-500 mt-1">Category: ${plant.category}</p>
      <div class="mt-4 flex items-center justify-between">
        <span class="text-lg font-bold text-green-700">৳${plant.price}</span>
        <button data-name="${plant.name}" data-price="${plant.price}" 
          class="add-to-cart bg-yellow-400 text-green-900 px-4 py-2 rounded-full hover:bg-yellow-500 transition">
          Add to Cart
        </button>
      </div>
    `;
    plantsContainer.appendChild(card);
  });


  document.querySelectorAll(".add-to-cart").forEach(btn =>
    btn.addEventListener("click", () => addToCart(btn.dataset.name, +btn.dataset.price))
  );


  document.querySelectorAll("h3[data-id]").forEach(title => {
    const plantData = plants.find(p => p.id == title.dataset.id);
    title.addEventListener("click", () => showDetailsFromData(plantData));
  });
}

function showDetailsFromData(plant) {
  if (!plant) return;


  const modal = document.createElement("div");
  modal.className = "fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4";


  modal.innerHTML = `
    <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative overflow-hidden">
  
  <!-- Close button as a proper styled button -->
  <button id="modal-close" class="absolute top-110  bg-gray-300 right-5 text-black px-4 py-1 rounded-lg hover:bg-gray-500 transition">
    Close
  </button>
  
  <!-- Plant image -->
  <div class="w-full h-64 overflow-hidden rounded-xl mb-4">
    <img src="${plant.image}" alt="${plant.name}" class="w-full h-full object-cover transition-transform hover:scale-105">
  </div>
  
  <!-- Plant details -->
  <h2 class="text-2xl font-bold text-green-800 mb-2">${plant.name}</h2>
  <p class="text-gray-700 mb-4">${plant.description}</p>
  <p class="text-green-600 font-semibold mb-2">Category: ${plant.category}</p>
  <p class="text-lg font-bold text-green-700 mb-4">৳${plant.price}</p>
</div>

  `;

  document.body.appendChild(modal);


  modal.querySelector("#modal-close").addEventListener("click", () => modal.remove());

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.remove();
  });
}


function addToCart(name, price) {
  cart.push({ name, price });
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.className = "flex justify-between items-center";
    li.innerHTML = `
      <span>${item.name}</span>
      <div class="flex gap-2 items-center">
        <span>৳${item.price}</span>
        <button class="text-red-500 font-bold" data-index="${index}">❌</button>
      </div>
    `;
    cartList.appendChild(li);
  });

  totalPriceEl.textContent = `৳${total}`;


  document.querySelectorAll("[data-index]").forEach(btn =>
    btn.addEventListener("click", () => {
      cart.splice(btn.dataset.index, 1);
      renderCart();
    })
  );
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let total = cart.reduce((sum, item) => sum + item.price, 0);
  alert(`Thank you for Checkout Total Amount: ৳${total}`);

  cart = []; 
  renderCart(); 
});


loadCategories();
loadCategory(1);