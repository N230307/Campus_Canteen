/* =========================================================
   GLOBAL CONFIGURATION & CONSTANTS (Module 1: const & Global Scope)
   ========================================================= */
const CANTEEN_NAME = "RGUKT Campus Canteen";
const GST_RATE = 0.05; // 5% GST

// Food Menu Data (Module 5 Mini Application)
const menuItems = [
  { id: 1, name: "Veg Fried Rice", price: 80, category: "Main Course" },
  { id: 2, name: "Chicken Biryani", price: 150, category: "Main Course" },
  { id: 3, name: "Masala Dosa", price: 60, category: "Tiffins" },
  { id: 4, name: "Sandwich", price: 50, category: "Snacks" },
  { id: 5, name: "Fresh Juice", price: 40, category: "Beverages" }
];

// Application State (Module 1: let)
let cart = [];
let customerName = "Guest Student";

/* =========================================================
   IIFE: INITIALIZE APPLICATION ON LOAD (Module 2.1.E)
   ========================================================= */
(function () {
  console.log(`${CANTEEN_NAME} Application Initialized via IIFE.`);
  const banner = document.getElementById("welcome-banner");
  if (banner) {
    banner.textContent = `Status: ${CANTEEN_NAME} Initialized and Ready!`;
  }
})();

/* =========================================================
   CORE FUNCTIONS (Module 2: Function Types & Parameters)
   ========================================================= */
// 1. Function Declaration (with parameters & return value)
function calculateItemSubtotal(price, quantity) {
  return price * quantity;
}

// 2. Function Expression (calculates GST)
const calculateGST = function (amount) {
  return amount * GST_RATE;
};

// 3. Arrow Function (calculates discount)
const calculateDiscount = (amount, discountPercent) => {
  return amount * (discountPercent / 100);
};

// 4. Function without parameters & without return value
function showWelcomeMessage() {
  console.log(`Welcome to ${CANTEEN_NAME}!`);
}

/* =========================================================
   MODULE 1 DEMO: VARIABLES & SCOPE
   ========================================================= */
document.getElementById("exploreScopeBtn").addEventListener("click", function () {
  // var demonstration
  var legacyVar = "Initial var";
  var legacyVar = "Redeclared var"; // Allowed with var

  // let demonstration
  let itemPrice = 150;
  let itemQuantity = 2;

  // Function scope
  function calculateTempBill() {
    let functionScopedTotal = calculateItemSubtotal(itemPrice, itemQuantity);

    // Block scope
    if (true) {
      let blockDiscount = 30;
      const blockGst = 15;
      console.log("Block Scope -> Discount:", blockDiscount, "GST:", blockGst);
    }

    // Lexical scope (inner function accessing outer function variable)
    function displayLexicalTotal() {
      console.log("Lexical Scope -> Accessing outer function total:", functionScopedTotal);
      return functionScopedTotal;
    }

    return displayLexicalTotal();
  }

  const result = calculateTempBill();
  console.log("Global Scope -> Canteen:", CANTEEN_NAME, "| Legacy var:", legacyVar);

  document.getElementById("scopeOutput").textContent =
    `Global: "${CANTEEN_NAME}" | var: "${legacyVar}" | Lexical Function Total for 2 Biryanis: ₹${result} (Check Console for block scope logs)`;
});

/* =========================================================
   MODULE 2 DEMO: JAVASCRIPT FUNCTIONS
   ========================================================= */
document.getElementById("btnFuncDecl").addEventListener("click", function () {
  const total = calculateItemSubtotal(80, 3);
  console.log("Function Declaration -> calculateItemSubtotal(80, 3):", total);
  document.getElementById("functionOutput").textContent =
    `Function Declaration: 3 Veg Fried Rice @ ₹80 = ₹${total}`;
});

document.getElementById("btnFuncExpr").addEventListener("click", function () {
  const gst = calculateGST(500);
  console.log("Function Expression -> calculateGST(500):", gst);
  document.getElementById("functionOutput").textContent =
    `Function Expression: 5% GST on ₹500 = ₹${gst.toFixed(2)}`;
});

document.getElementById("btnArrowFunc").addEventListener("click", function () {
  const discount = calculateDiscount(500, 10);
  console.log("Arrow Function -> calculateDiscount(500, 10):", discount);
  document.getElementById("functionOutput").textContent =
    `Arrow Function: 10% Discount on ₹500 = ₹${discount.toFixed(2)}`;
});

document.getElementById("btnAnonFunc").addEventListener("click", function () {
  showWelcomeMessage();
  console.log("Anonymous Function executed as click event callback.");
  document.getElementById("functionOutput").textContent =
    `Anonymous Function Callback executed! Welcome message logged to console.`;
});

document.getElementById("btnIIFE").addEventListener("click", function () {
  const iifeStatus = (function () {
    return "IIFE executed immediately upon invocation!";
  })();
  console.log(iifeStatus);
  document.getElementById("functionOutput").textContent = iifeStatus;
});

/* =========================================================
   MODULE 3 DEMO: JAVASCRIPT EVENTS
   ========================================================= */
const mouseCard = document.getElementById("mouseDemoCard");
const mouseTestBtn = document.getElementById("mouseTestBtn");
const keyboardInput = document.getElementById("keyboardTestInput");
const demoForm = document.getElementById("demoOrderForm");
const demoCustomerField = document.getElementById("demoCustomerField");
const eventOutput = document.getElementById("eventOutput");

// Mouse events: mouseover, mouseout, click, dblclick
mouseCard.addEventListener("mouseover", () => {
  mouseCard.classList.add("card-highlight");
});
mouseCard.addEventListener("mouseout", () => {
  mouseCard.classList.remove("card-highlight");
});
mouseTestBtn.addEventListener("click", () => {
  eventOutput.textContent = "Mouse Event: Single 'click' detected on Test Mouse Events button.";
});
mouseTestBtn.addEventListener("dblclick", () => {
  eventOutput.textContent = "Mouse Event: Double-click ('dblclick') detected! Food item details expanded.";
});

// Keyboard events: keydown, keyup, input
keyboardInput.addEventListener("keydown", (e) => {
  console.log("Key pressed (keydown):", e.key);
});
keyboardInput.addEventListener("keyup", (e) => {
  eventOutput.textContent = `Keyboard Event: Released key "${e.key}" | Current value: "${keyboardInput.value}"`;
});
document.getElementById("keyboardTestBtn").addEventListener("click", () => {
  keyboardInput.focus();
  eventOutput.textContent = "Type inside the keyboard input box to observe keydown and keyup events.";
});

// Form events: focus, blur, submit
demoCustomerField.addEventListener("focus", () => {
  eventOutput.textContent = "Form Event: Customer field focused.";
});
demoCustomerField.addEventListener("blur", () => {
  const val = demoCustomerField.value.trim();
  eventOutput.textContent = val
    ? `Form Event: Field blurred. Validated name: "${val}".`
    : "Form Event: Field blurred. Warning: Name field is empty!";
});
demoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  eventOutput.textContent = `Form Event: Form submitted for "${demoCustomerField.value}"!`;
});

// Window & Document events: DOMContentLoaded, resize, scroll
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded: HTML parsing complete.");
});
window.addEventListener("resize", () => {
  const info = document.getElementById("windowInfo");
  if (info) {
    info.textContent = `Viewport: ${window.innerWidth}px × ${window.innerHeight}px`;
  }
});

/* =========================================================
   MODULE 4 DEMO: EVENT TRIGGERS & HANDLING
   ========================================================= */
const triggerOutput = document.getElementById("triggerOutput");

// 1. Inline Event Handler function
function inlineTriggerHandler() {
  triggerOutput.textContent = "Inline Event Handling: onclick=\"inlineTriggerHandler()\" executed.";
}

// 2. DOM Event Property
document.getElementById("domPropBtn").onclick = function () {
  triggerOutput.textContent = "DOM Event Property: element.onclick executed.";
};

// 3. addEventListener & removeEventListener
const triggerEventBtn = document.getElementById("triggerEventBtn");
function removableHandler() {
  triggerOutput.textContent = "Event Listener Active: Trigger Event button clicked!";
}
triggerEventBtn.addEventListener("click", removableHandler);

document.getElementById("removeListenerBtn").addEventListener("click", function () {
  triggerEventBtn.removeEventListener("click", removableHandler);
  triggerOutput.textContent = "removeEventListener(): Removed handler from 'Trigger Event' button.";
});

// 4. Programmatic click() -> Auto Add to Cart
document.getElementById("autoAddBtn").addEventListener("click", function () {
  const firstAddBtn = document.querySelector(".add-to-cart-btn");
  if (firstAddBtn) {
    firstAddBtn.click(); // Programmatically triggers click()
    triggerOutput.textContent = "Programmatic click(): Automatically clicked 'Add to Cart' for Veg Fried Rice!";
  }
});

// 5. CustomEvent & dispatchEvent()
document.addEventListener("orderPlaced", function (e) {
  triggerOutput.textContent = `CustomEvent Received -> Order #${e.detail.orderId} | Status: ${e.detail.status}`;
});

document.getElementById("customEventBtn").addEventListener("click", function () {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: 101, status: "Success" }
  });
  document.dispatchEvent(orderEvent);
});

/* =========================================================
   MODULE 5 DEMO: POPUP BOXES
   ========================================================= */
document.getElementById("alertBoxBtn").addEventListener("click", function () {
  alert("Order placed successfully!");
});

document.getElementById("confirmOrderBtn").addEventListener("click", function () {
  const confirmed = confirm("Do you want to place the order?");
  document.getElementById("popupOutput").textContent = confirmed
    ? "Confirm Box Result: Order Confirmed (true)."
    : "Confirm Box Result: Order Cancelled (false).";
});

document.getElementById("promptNameBtn").addEventListener("click", function () {
  const enteredName = prompt("Enter your name:");
  if (enteredName && enteredName.trim() !== "") {
    customerName = enteredName.trim();
    document.getElementById("popupOutput").textContent = `Customer Name: ${customerName}`;
    document.getElementById("cartCustomerDisplay").textContent = `Customer: ${customerName}`;
  }
});

/* =========================================================
   MINI APPLICATION: FOOD MENU & SHOPPING CART
   ========================================================= */
const foodMenuGrid = document.getElementById("foodMenuGrid");
const foodSearchInput = document.getElementById("foodSearchInput");
const cartItemsList = document.getElementById("cartItemsList");
const discountSelect = document.getElementById("discountSelect");
const cartContainer = document.getElementById("cartContainer");

// Custom Event Listener for Cart Updates
cartContainer.addEventListener("cartUpdated", function (e) {
  document.getElementById("cartNotification").textContent = e.detail.message;
  console.log("Custom Cart Event:", e.detail.message);
});

function notifyCartChange(message) {
  const event = new CustomEvent("cartUpdated", { detail: { message } });
  cartContainer.dispatchEvent(event);
}

// Render Food Menu Cards
function renderMenu(items) {
  foodMenuGrid.innerHTML = "";
  if (items.length === 0) {
    foodMenuGrid.innerHTML = "<p>No matching food items found.</p>";
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="badge">${item.category}</span>
      <h3>${item.name}</h3>
      <p class="food-price">₹${item.price}</p>
      <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
    `;

    // Double-click card for details
    card.addEventListener("dblclick", () => {
      alert(`${item.name} (${item.category}) — Freshly prepared at ${CANTEEN_NAME} for ₹${item.price}.`);
    });

    foodMenuGrid.appendChild(card);
  });

  // Attach Click Events to Add to Cart buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = Number(this.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

// Add Item to Cart
function addToCart(itemId) {
  const food = menuItems.find((m) => m.id === itemId);
  if (!food) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...food, quantity: 1 });
  }

  renderCart();
  notifyCartChange(`Added "${food.name}" to cart.`);
}

// Update Quantity (+ / -)
function updateQuantity(itemId, change) {
  const index = cart.findIndex((c) => c.id === itemId);
  if (index === -1) return;

  cart[index].quantity += change;
  const itemName = cart[index].name;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
    notifyCartChange(`Removed "${itemName}" from cart.`);
  } else {
    notifyCartChange(`Updated "${itemName}" quantity to ${cart[index].quantity}.`);
  }

  renderCart();
}

// Remove Item Completely
function removeFromCart(itemId) {
  const item = cart.find((c) => c.id === itemId);
  cart = cart.filter((c) => c.id !== itemId);
  renderCart();
  if (item) {
    notifyCartChange(`Removed "${item.name}" from cart.`);
  }
}

// Render Shopping Cart & Calculate Final Bill
function renderCart() {
  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p>Your cart is currently empty.</p>";
    updateBillSummary(0);
    return;
  }

  cartItemsList.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item) => {
    const itemTotal = calculateItemSubtotal(item.price, item.quantity);
    subtotal += itemTotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>₹${item.price} × ${item.quantity} = ₹${itemTotal}</span>
      </div>
      <div class="cart-controls">
        <button class="btn-sm btn-outline qty-dec" data-id="${item.id}">-</button>
        <span>${item.quantity}</span>
        <button class="btn-sm btn-outline qty-inc" data-id="${item.id}">+</button>
        <button class="btn-sm btn-danger remove-item" data-id="${item.id}">×</button>
      </div>
    `;
    cartItemsList.appendChild(row);
  });

  // Quantity & Remove listeners
  document.querySelectorAll(".qty-dec").forEach((btn) => {
    btn.addEventListener("click", () => updateQuantity(Number(btn.dataset.id), -1));
  });
  document.querySelectorAll(".qty-inc").forEach((btn) => {
    btn.addEventListener("click", () => updateQuantity(Number(btn.dataset.id), 1));
  });
  document.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(Number(btn.dataset.id)));
  });

  updateBillSummary(subtotal);
}

// Calculate Discount, GST, and Final Total
function updateBillSummary(subtotal) {
  const discountPercent = Number(discountSelect.value);
  const discountAmount = calculateDiscount(subtotal, discountPercent);
  const discountedAmount = subtotal - discountAmount;
  const gstAmount = calculateGST(discountedAmount);
  const finalTotal = discountedAmount + gstAmount;

  document.getElementById("billSubtotal").textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById("billDiscount").textContent = `-₹${discountAmount.toFixed(2)}`;
  document.getElementById("billGST").textContent = `₹${gstAmount.toFixed(2)}`;
  document.getElementById("billTotal").textContent = `₹${finalTotal.toFixed(2)}`;
}

// Live Search Input Event
foodSearchInput.addEventListener("input", function () {
  const query = this.value.toLowerCase().trim();
  const filtered = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
  );
  renderMenu(filtered);
});

// Discount Change Event
discountSelect.addEventListener("change", () => {
  renderCart();
});

// Checkout Flow (Confirm -> Prompt -> Alert)
document.getElementById("placeOrderBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add food items before placing an order.");
    return;
  }

  const isConfirmed = confirm("Do you want to confirm and place your canteen order?");
  if (!isConfirmed) {
    notifyCartChange("Order placement cancelled by user.");
    return;
  }

  const nameInput = prompt("Please enter your name for the order receipt:", customerName);
  if (nameInput === null || nameInput.trim() === "") {
    alert("Order cancelled: Customer name is required.");
    return;
  }

  customerName = nameInput.trim();
  document.getElementById("cartCustomerDisplay").textContent = `Customer: ${customerName}`;

  const finalAmount = document.getElementById("billTotal").textContent;
  alert(`Order placed successfully!\nThank you, ${customerName}.\nTotal Paid: ${finalAmount}`);

  // Reset cart after order
  cart = [];
  renderCart();
  notifyCartChange(`Last order placed by ${customerName} (${finalAmount}).`);
});

// Initial Menu Render
renderMenu(menuItems);
