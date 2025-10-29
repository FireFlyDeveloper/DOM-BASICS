const productsContainer = document.getElementById("Products");
const cartsContainer = document.getElementById("Carts");
const totalPriceEl = document.getElementById("totalPrice");
const loader = document.getElementById("loader");

let cart = [];
let page = 1;
let isLoading = false;
let totalPages = Infinity;

async function fetchProducts() {
  if (isLoading || page > totalPages) return;
  isLoading = true;
  loader.classList.remove("hidden");

  try {
    const res = await fetch(`https://shop-sm-api.vercel.app/api/get?page=${page}`);
    const data = await res.json();
    totalPages = data.totalPages;

    data.items.forEach((item) => {
      const div = document.createElement("div");
      div.className =
        "bg-white shadow rounded-xl p-4 hover:shadow-lg transition cursor-pointer border flex flex-col items-center text-center";
      div.innerHTML = `
        <img src="${item.small_image.url}" alt="${item.name}" class="w-28 h-28 object-contain mb-3">
        <p class="font-bold text-gray-800 text-sm line-clamp-2 mb-2">${item.name}</p>
        <p class="text-blue-600 font-semibold text-lg mb-3">₱${parseFloat(
        item.price.regularPrice.amount.value
      ).toFixed(2)}</p>
        <button class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Add to Cart</button>
      `;

      div.querySelector("button").addEventListener("click", () =>
        addToCart(item)
      );

      productsContainer.append(div);
    });

    page++;
  } catch (error) {
    console.error("Error loading products:", error);
  } finally {
    loader.classList.add("hidden");
    isLoading = false;
  }
}

function addToCart(item) {
  const existing = cart.find((i) => i.id === item.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  renderCart();
}

function renderCart() {
  cartsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    const price = parseFloat(item.price.regularPrice.amount.value);
    total += price * item.qty;

    const div = document.createElement("div");
    div.className =
      "flex items-center justify-between bg-white shadow rounded-lg p-3 border hover:bg-gray-100 transition";
    div.innerHTML = `
      <div class="flex items-center gap-3">
        <img src="${item.small_image.url}" class="w-14 h-14 object-contain rounded-lg" alt="">
        <div>
          <p class="font-semibold text-gray-700">${item.name}</p>
          <p class="text-blue-600 font-semibold">₱${price.toFixed(2)} x ${item.qty}</p>
        </div>
      </div>
      <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium">Remove</button>
    `;

    div.querySelector("button").addEventListener("click", () =>
      removeFromCart(item.id)
    );

    cartsContainer.append(div);
  });

  totalPriceEl.textContent = `₱${total.toFixed(2)}`;
}

// productsContainer.addEventListener("scroll", () => {
//   if (
//     productsContainer.scrollTop + productsContainer.clientHeight >=
//     productsContainer.scrollHeight - 50
//   ) {
//     fetchProducts();
//   }
// });

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(`Checkout complete! Total: ${totalPriceEl.textContent}`);
  cart = [];
  renderCart();
});

// fetchProducts();

const mainContainer = document.getElementById("mainContainer");

const products = Array.from(mainContainer.firstElementChild.firstElementChild.nextElementSibling.children);

products.forEach((product) => {
  const button = product.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling;
  button.addEventListener("click", () => {
    const name = product.firstElementChild.nextElementSibling.textContent;
    const priceText = product.firstElementChild.nextElementSibling.nextElementSibling.textContent;
    const priceValue = parseFloat(priceText.replace('₱', ''));
    const imgSrc = product.firstElementChild.src;

    const item = {
      id: name,
      name: name,
      price: { regularPrice: { amount: { value: priceValue } } },
      small_image: { url: imgSrc }
    };

    addToCart(item);
  });
});