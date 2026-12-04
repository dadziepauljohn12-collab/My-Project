
const products = [
  {
    id: 1,
    name: " Rice",
    category: "Groceries",
    description: "Rice for everyday family meals.",
    price: 180,
    image: "./images/Rice.jpg"
  },
  {
    id: 2,
    name: "HonDi Tomato Mix",
    category: "Canned Foods",
    description: "Canned tomato mix for cooking.",
    price: 25,
    image: "./images/tomato.jpg"
  },
  {
    id: 3,
    name: "Cooking Oil",
    category: "Cooking Essentials",
    description: "Quality cooking oil for your kitchen.",
    price: 75,
    image: "./images/oil.jpg"
  },
  {
    id: 4,
    name: "Personal Care Essentials",
    category: "Personal Care",
    description: "Toothpaste, toothbrushes and other care items.",
    price: 20,
    image: "./images/Cosmetics.jpg"
  },
  {
    id: 5,
    name: "Skin Care Products",
    category: "Personal Care",
    description: "Moisturizers, cleansers and other skin care items.",
    price: 60,
    image: "./images/pomade.jpg"
  },
  {
    id: 6,
    name: "Snacks",
    category: "Groceries",
    description: "Delicious snacks for any time of the day.",
    price: 10,
    image: "./images/snacs.jpg"
  },
  {
    id: 7,
    name: "Soft Drinks",
    category: "Beverages",
    description: "Refreshing soft drinks for any occasion.",
    price: 15,
    image: "./images/soft-drinks.jpg"
  },
  {
    id: 8,
    name: "Spices",
    category: "Groceries",
    description: "A variety of spices for your cooking needs.",
    price: 5,
    image: "./images/Spicies.jpg"
  },
  {
    id: 9 ,
    name: "Water",
    category: "Beverages",
    description: "Bottled water for hydration.",
    price: 10,
    image: "./images/water.jpg"
  },
  {
    id: 10,
    name: "Alcoholic Drinks",
    category: "Beverages",
    description: "Variety of alcoholic beverages.",
    price: 20,
    image: "./images/Heineken.jpg"
  },
  {
    id:11,
    name:"Creamed Biscuits",
    category: "Groceries",
    description: "Delicious creamed biscuits for any time of the day.",
    price: 15,
    image: "./images/biscuits.jpg"
  },
  {
    id:12,
    name:"Drinks",
    category: "Beverages",
    description: "Refreshing drinks for any occasion.",
    price: 15,
    image: "./images/drinks.jpg"
  },
];


let cart = [];

let activeCategory = "All";


const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartPanel = document.getElementById("cartPanel");
const pageShade = document.getElementById("pageShade");

// Format prices in Ghana cedis
const money = (value) => `GH₵${value.toFixed(2)}`;


function renderProducts() {

  const term = searchInput.value.trim().toLowerCase();

  const shown = products.filter(product => {

    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(term);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = shown.length
    ? shown.map(product => `
      <article class="product-card">

        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >
        </div>

        <div class="product-info">

          <span class="product-category">
            ${product.category}
          </span>

          <h3>${product.name}</h3>

          <p class="product-description">
            ${product.description}
          </p>

          <div class="product-bottom">

            <span class="price">
              ${money(product.price)}
            </span>

            <button
              class="add-button"
              onclick="addToCart(${product.id})"
            >
              Add to cart
            </button>

          </div>

        </div>

      </article>
    `).join("")
    : '<p class="no-results">No products found. Try another search.</p>';
}


function addToCart(id) {

  const item = cart.find(row => row.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  renderCart();
  openCart();
}



function changeQuantity(id, amount) {

  const item = cart.find(row => row.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(row => row.id !== id);
  }

  renderCart();
}



function renderCart() {

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce((sum, item) => {

    const product = products.find(
      p => p.id === item.id
    );

    return sum + product.price * item.quantity;

  }, 0);

  document.getElementById("cartCount").textContent = count;

  document.getElementById("cartTotal").textContent =
    money(total);

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(item => {

        const product = products.find(
          p => p.id === item.id
        );

        return `
          <div class="cart-row">

            <div>

              <strong>${product.name}</strong>

              <small>
                ${money(product.price)} each
              </small>

              <div class="quantity-controls">

                <button
                  aria-label="Decrease ${product.name}"
                  onclick="changeQuantity(${product.id}, -1)"
                >
                  −
                </button>

                <span>${item.quantity}</span>

                <button
                  aria-label="Increase ${product.name}"
                  onclick="changeQuantity(${product.id}, 1)"
                >
                  +
                </button>

              </div>

            </div>

            <strong>
              ${money(product.price * item.quantity)}
            </strong>

          </div>
        `;

      }).join("")
    : '<p class="empty-cart">Your cart is empty.</p>';
}


function openCart() {

  cartPanel.classList.add("open");

  pageShade.classList.add("show");

  cartPanel.setAttribute("aria-hidden", "false");
}


function closeCart() {

  cartPanel.classList.remove("open");

  pageShade.classList.remove("show");

  cartPanel.setAttribute("aria-hidden", "true");
}


document.getElementById("cartToggle")
  .addEventListener("click", openCart);

document.getElementById("closeCart")
  .addEventListener("click", closeCart);

pageShade.addEventListener("click", closeCart);



searchInput.addEventListener("input", renderProducts);


document.getElementById("categoryFilters")
  .addEventListener("click", event => {

    const button = event.target.closest(
      "button[data-category]"
    );

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".filter")
      .forEach(element => {

        element.classList.toggle(
          "active",
          element === button
        );

      });

    renderProducts();

  });



document.getElementById("checkoutButton")
  .addEventListener("click", () => {

    if (cart.length === 0) {

      alert(
        "Your cart is empty. Add products before checkout."
      );

      return;
    }

    const total = cart.reduce((sum, item) => {

      const product = products.find(
        p => p.id === item.id
      );

      return sum + product.price * item.quantity;

    }, 0);

    alert(
      `Thank you for shopping with My Brother Supermarket!

Your demo order total is ${money(total)}.

This is a project demonstration; no payment has been made.`
    );

    cart = [];

    renderCart();

    closeCart();

  });



document.getElementById("year").textContent =
  new Date().getFullYear();

renderProducts();

renderCart();
