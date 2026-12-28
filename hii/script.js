// // home page
// let Explore=document.getElementById('Explore')
// let application=document.getElementById('Application')
// Explore.onclick=function goToPage(){
//   window.location.href="ExploreJS.html";
// }
// application.onclick=function goToPage(){
//   window.location.href="Canteen.html";
// }

// function toggleMenu() {
//     let nav = document.getElementById("navbar");

//     nav.classList.toggle("active");
// }
// // variables
// function showVar() {
//    document.getElementById('var').innerHTML="var name = 'JS Universe'";
// }

// function showLet() {
//     document.getElementById('var').innerHTML="let price = 100";
// }

// function showConst() {
//     document.getElementById('var').innerHTML="const gst = 5";

// }
// // scope
// function hideExamples() {
//     document.getElementById("global").style.display = "none";
//     document.getElementById("functional").style.display = "none";
//     document.getElementById("block").style.display = "none";
//     document.getElementById("lexical").style.display = "none";
// }

// function globalScope() {
//     hideExamples();
//     document.getElementById("global").style.display = "block";
// }

// function functionScope() {
//     hideExamples();
//     document.getElementById("functional").style.display = "block";
// }

// function blockScope() {
//     hideExamples();
//     document.getElementById("block").style.display = "block";
// }

// function lexicalScope() {
//     hideExamples();
//     document.getElementById("lexical").style.display = "block";
// }
// // functions
// function hideFunctionExamples() {
//     document.querySelectorAll(".function")
//         .forEach(div => div.style.display = "none");
// }

// function declarate() {
//     hideFunctionExamples();
//     document.getElementById("declaration").style.display = "block";
// }

// function expr() {
//     hideFunctionExamples();
//     document.getElementById("expression").style.display = "block";
// }

// function arrow() {
//     hideFunctionExamples();
//     document.getElementById("arrow").style.display = "block";
// }

// function anonymous() {
//     hideFunctionExamples();
//     document.getElementById("anonymous").style.display = "block";
// }

// function iife() {
//     hideFunctionExamples();
//     document.getElementById("iife").style.display = "block";
// }
// //event triggers
// function hideEventTriggerExamples() {
//     document.querySelectorAll(".event-trigger-example")
//     .forEach(div => div.style.display = "none");
// }

// function showInline() {
//     hideEventTriggerExamples();
//     document.getElementById("inlineExample").style.display = "block";
// }

// function showDOM() {
//     hideEventTriggerExamples();
//     document.getElementById("domExample").style.display = "block";
// }

// function showListener() {
//     hideEventTriggerExamples();
//     document.getElementById("listenerExample").style.display = "block";
// }

// function showProgrammatic() {
//     hideEventTriggerExamples();
//     document.getElementById("programmaticExample").style.display = "block";
// }

// function showCustom() {
//     hideEventTriggerExamples();
//     document.getElementById("customExample").style.display = "block";
// }
// // popup boxes
// function showAlert() {
//     alert("Welcome to JS Universe!");
// }
// function showConfirm() {
//     let result = confirm("Do you want to place your order?");

//     if (result) {
//         alert("Your order has been placed!");
//     } else {
//         alert("Order cancelled!");
//     }
// }
// function showPrompt() {
//     let name = prompt("Enter your name:");

//     if (name !== null && name.trim() !== "") {
//         alert("Welcome " + name + "!");
//     } else {
//         alert("No name entered!");
//     }
// }


// // Campus Canteen Ordering System
// // Connect this file with: <script src="script.js" defer></script>

// (function () {
//   const canteenName = "JS Universe Campus Canteen";
//   const gstRate = 0.05;
//   const discountRate = 0.10;

//   const foodItems = {
//     rice: { name: "Veg Fried Rice", price: 80 },
//     biryani: { name: "Chicken Biryani", price: 150 },
//     dosa: { name: "Masala Dosa", price: 60 },
//     sandwich: { name: "Sandwich", price: 50 },
//     juice: { name: "Fresh Juice", price: 40 }
//   };

//   let cart = [];
//   let discountApplied = false;

//   const foodGrid = document.getElementById("foodGrid");
//   const cartItems = document.getElementById("cartItems");
//   const cartCount = document.getElementById("cartCount");
//   const subtotalOutput = document.getElementById("subtotal");
//   const discountOutput = document.getElementById("discountAmount");
//   const gstOutput = document.getElementById("gstAmount");
//   const finalTotalOutput = document.getElementById("finalTotal");
//   const discountBtn = document.getElementById("discountBtn");
//   const checkoutBtn = document.getElementById("checkoutBtn");
//   const foodSearch = document.getElementById("foodSearch");
//   const noResults = document.getElementById("noResults");
//   const autoAddBtn = document.getElementById("autoAddBtn");
//   const keyOutput = document.getElementById("keyOutput");
//   const orderMessage = document.getElementById("orderMessage");

//   // Stop safely if this script is connected to a different HTML page.
//   if (!foodGrid || !cartItems || !checkoutBtn) {
//     console.error("Canteen elements were not found. Check that the correct HTML page is open.");
//     return;
//   }

//   const money = amount => "₹" + amount.toFixed(2);

//   // Function declaration: add an item or increase its quantity.
//   function addToCart(id) {
//     const item = foodItems[id];
//     if (!item) return;

//     const existingItem = cart.find(cartItem => cartItem.id === id);

//     if (existingItem) {
//       existingItem.quantity += 1;
//     } else {
//       cart.push({ id, name: item.name, price: item.price, quantity: 1 });
//     }

//     renderCart();
//     document.dispatchEvent(new CustomEvent("cartUpdated", {
//       detail: { itemName: item.name, cartCount: cart.length }
//     }));
//   }

//   // Function declaration: calculate an item's subtotal.
//   function calculateItemSubtotal(price, quantity) {
//     return price * quantity;
//   }

//   // Function expression: calculate GST.
//   const calculateGST = amount => amount * gstRate;

//   // Arrow function: calculate discount.
//   const calculateDiscount = amount => discountApplied ? amount * discountRate : 0;

//   function renderCart() {
//     if (cart.length === 0) {
//       cartItems.innerHTML = `
//         <div class="empty-cart">
//           <span aria-hidden="true">🛒</span>
//           <h3>Your cart is empty</h3>
//           <p>Add something delicious from the food menu.</p>
//         </div>`;
//     } else {
//       cartItems.innerHTML = cart.map(item => `
//         <div class="cart-row" data-cart-id="${item.id}">
//           <div>
//             <div class="cart-item-name">${item.name}</div>
//             <div class="cart-item-price">${money(item.price)} each</div>
//           </div>
//           <label class="quantity-control">
//             <span class="sr-only">Quantity for ${item.name}</span>
//             <input class="quantity-input" type="number" min="1" max="99"
//               value="${item.quantity}" data-quantity="${item.id}">
//           </label>
//           <strong class="cart-subtotal">${money(calculateItemSubtotal(item.price, item.quantity))}</strong>
//           <button class="remove-button" type="button" data-remove="${item.id}">Remove</button>
//         </div>
//       `).join("");
//     }

//     const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
//     const subtotal = cart.reduce(
//       (sum, item) => sum + calculateItemSubtotal(item.price, item.quantity), 0
//     );
//     const discount = calculateDiscount(subtotal);
//     const taxableAmount = subtotal - discount;
//     const gst = calculateGST(taxableAmount);
//     const finalTotal = taxableAmount + gst;

//     if (cartCount) cartCount.textContent = itemCount;
//     if (subtotalOutput) subtotalOutput.textContent = money(subtotal);
//     if (discountOutput) discountOutput.textContent = "− " + money(discount);
//     if (gstOutput) gstOutput.textContent = money(gst);
//     if (finalTotalOutput) finalTotalOutput.textContent = money(finalTotal);

//     checkoutBtn.disabled = cart.length === 0;
//     if (discountBtn) {
//       discountBtn.textContent = discountApplied ? "Remove Discount" : "Apply 10% Discount";
//       discountBtn.disabled = cart.length === 0;
//     }
//   }

//   // Add-to-cart buttons.
//   foodGrid.addEventListener("click", function (event) {
//     const button = event.target.closest(".add-button");
//     if (!button) return;
//     addToCart(button.dataset.id);
//   });

//   // Quantity changes and remove buttons.
//   cartItems.addEventListener("change", function (event) {
//     if (!event.target.matches("[data-quantity]")) return;

//     const id = event.target.dataset.quantity;
//     const quantity = Math.max(1, Math.min(99, Number(event.target.value) || 1));
//     const item = cart.find(cartItem => cartItem.id === id);

//     if (item) {
//       item.quantity = quantity;
//       renderCart();
//     }
//   });

//   cartItems.addEventListener("click", function (event) {
//     const button = event.target.closest("[data-remove]");
//     if (!button) return;

//     cart = cart.filter(item => item.id !== button.dataset.remove);
//     renderCart();
//   });

//   // Search food items using the input event.
//   if (foodSearch) {
//     foodSearch.addEventListener("input", function () {
//       const query = foodSearch.value.trim().toLowerCase();
//       let visibleCount = 0;

//       foodGrid.querySelectorAll(".food-card").forEach(card => {
//         const matches = card.dataset.name.toLowerCase().includes(query);
//         card.hidden = !matches;
//         if (matches) visibleCount++;
//       });

//       if (noResults) noResults.hidden = visibleCount !== 0;
//     });
//   }

//   // Automatically trigger the first Add to Cart button using click().
//   if (autoAddBtn) {
//     autoAddBtn.addEventListener("click", function () {
//       const firstAddButton = foodGrid.querySelector(".add-button");
//       if (firstAddButton) firstAddButton.click();
//     });
//   }

//   // Apply or remove the discount.
//   if (discountBtn) {
//     discountBtn.addEventListener("click", function () {
//       discountApplied = !discountApplied;
//       renderCart();
//     });
//   }

//   // Place order using confirm(), prompt() and alert().
//   checkoutBtn.addEventListener("click", function () {
//     if (cart.length === 0) return;

//     const confirmed = confirm("Do you want to place your order?");
//     if (!confirmed) {
//       if (orderMessage) orderMessage.textContent = "Order cancelled.";
//       return;
//     }

//     const customerName = prompt("Please enter your name:");
//     if (customerName === null || customerName.trim() === "") {
//       alert("Please enter your name. The order was not placed.");
//       return;
//     }

//     const total = finalTotalOutput ? finalTotalOutput.textContent : "";
//     const orderedItems = cart.map(item => `${item.name} × ${item.quantity}`).join(", ");

//     if (orderMessage) {
//       orderMessage.textContent = `Thank you, ${customerName.trim()}! Your order has been placed.`;
//     }

//     alert(`Thank you, ${customerName.trim()}!\nYour order has been placed successfully.\nTotal: ${total}`);
//     document.dispatchEvent(new CustomEvent("orderPlaced", {
//       detail: { customerName: customerName.trim(), items: orderedItems, total }
//     }));

//     cart = [];
//     discountApplied = false;
//     renderCart();
//   });

//   // Keyboard event demonstration.
//   document.addEventListener("keydown", function (event) {
//     if (keyOutput) keyOutput.textContent = "Last key: " + event.key;
//   });

//   // Custom cart update event.
//   document.addEventListener("cartUpdated", function (event) {
//     console.log("Cart updated:", event.detail);
//   });

//   // IIFE initializes the application when the page loads.
//   renderCart();
//   console.log(canteenName + " initialized successfully.");
// })();
// home page
const Explore = document.getElementById('Explore');
const application = document.getElementById('Application');

if (Explore) {
  Explore.addEventListener('click', function () {
    window.location.href = "ExploreJS.html";
  });
}

if (application) {
  application.addEventListener('click', function () {
    window.location.href = "Canteen.html";
  });
}

function toggleMenu() {
    let nav = document.getElementById("navbar");

    nav.classList.toggle("active");
}
// variables
function showVar() {
   document.getElementById('var').innerHTML="var name = 'JS Universe'";
}

function showLet() {
    document.getElementById('var').innerHTML="let price = 100";
}

function showConst() {
    document.getElementById('var').innerHTML="const gst = 5";

}
// scope
function hideExamples() {
    document.getElementById("global").style.display = "none";
    document.getElementById("functional").style.display = "none";
    document.getElementById("block").style.display = "none";
    document.getElementById("lexical").style.display = "none";
}

function globalScope() {
    hideExamples();
    document.getElementById("global").style.display = "block";
}

function functionScope() {
    hideExamples();
    document.getElementById("functional").style.display = "block";
}

function blockScope() {
    hideExamples();
    document.getElementById("block").style.display = "block";
}

function lexicalScope() {
    hideExamples();
    document.getElementById("lexical").style.display = "block";
}
// functions
function hideFunctionExamples() {
    document.querySelectorAll(".function")
        .forEach(div => div.style.display = "none");
}

function declarate() {
    hideFunctionExamples();
    document.getElementById("declaration").style.display = "block";
}

function expr() {
    hideFunctionExamples();
    document.getElementById("expression").style.display = "block";
}

function arrow() {
    hideFunctionExamples();
    document.getElementById("arrow").style.display = "block";
}

function anonymous() {
    hideFunctionExamples();
    document.getElementById("anonymous").style.display = "block";
}

function iife() {
    hideFunctionExamples();
    document.getElementById("iife").style.display = "block";
}
//event triggers
function hideEventTriggerExamples() {
    document.querySelectorAll(".event-trigger-example")
    .forEach(div => div.style.display = "none");
}

function showInline() {
    hideEventTriggerExamples();
    document.getElementById("inlineExample").style.display = "block";
}

function showDOM() {
    hideEventTriggerExamples();
    document.getElementById("domExample").style.display = "block";
}

function showListener() {
    hideEventTriggerExamples();
    document.getElementById("listenerExample").style.display = "block";
}

function showProgrammatic() {
    hideEventTriggerExamples();
    document.getElementById("programmaticExample").style.display = "block";
}

function showCustom() {
    hideEventTriggerExamples();
    document.getElementById("customExample").style.display = "block";
}
// popup boxes
function showAlert() {
    alert("Welcome to JS Universe!");
}
function showConfirm() {
    let result = confirm("Do you want to place your order?");

    if (result) {
        alert("Your order has been placed!");
    } else {
        alert("Order cancelled!");
    }
}
function showPrompt() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        alert("Welcome " + name + "!");
    } else {
        alert("No name entered!");
    }
}


// Campus Canteen Ordering System
// Connect this file with: <script src="script.js" defer></script>

(function () {
  const canteenName = "JS Universe Campus Canteen";
  const gstRate = 0.05;
  const discountRate = 0.10;

  const foodItems = {
    rice: { name: "Veg Fried Rice", price: 80 },
    biryani: { name: "Chicken Biryani", price: 150 },
    dosa: { name: "Masala Dosa", price: 60 },
    sandwich: { name: "Sandwich", price: 50 },
    juice: { name: "Fresh Juice", price: 40 }
  };

  let cart = [];
  let discountApplied = false;

  const foodGrid = document.getElementById("foodGrid");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const subtotalOutput = document.getElementById("subtotal");
  const discountOutput = document.getElementById("discountAmount");
  const gstOutput = document.getElementById("gstAmount");
  const finalTotalOutput = document.getElementById("finalTotal");
  const discountBtn = document.getElementById("discountBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const foodSearch = document.getElementById("foodSearch");
  const noResults = document.getElementById("noResults");
  const autoAddBtn = document.getElementById("autoAddBtn");
  const keyOutput = document.getElementById("keyOutput");
  const orderMessage = document.getElementById("orderMessage");

  // Stop safely if this script is connected to a different HTML page.
  if (!foodGrid || !cartItems || !checkoutBtn) {
    console.error("Canteen elements were not found. Check that the correct HTML page is open.");
    return;
  }

  const money = amount => "₹" + amount.toFixed(2);

  // Function declaration: add an item or increase its quantity.
  function addToCart(id) {
    const item = foodItems[id];
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id, name: item.name, price: item.price, quantity: 1 });
    }

    renderCart();
    document.dispatchEvent(new CustomEvent("cartUpdated", {
      detail: { itemName: item.name, cartCount: cart.length }
    }));
  }

  // Function declaration: calculate an item's subtotal.
  function calculateItemSubtotal(price, quantity) {
    return price * quantity;
  }

  // Function expression: calculate GST.
  const calculateGST = amount => amount * gstRate;

  // Arrow function: calculate discount.
  const calculateDiscount = amount => discountApplied ? amount * discountRate : 0;

  function renderCart() {
    if (cart.length === 0) {
      cartItems.innerHTML = `
        <div class="empty-cart">
          <span aria-hidden="true">🛒</span>
          <h3>Your cart is empty</h3>
          <p>Add something delicious from the food menu.</p>
        </div>`;
    } else {
      cartItems.innerHTML = cart.map(item => `
        <div class="cart-row" data-cart-id="${item.id}">
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${money(item.price)} each</div>
          </div>
          <label class="quantity-control">
            <span class="sr-only">Quantity for ${item.name}</span>
            <input class="quantity-input" type="number" min="1" max="99"
              value="${item.quantity}" data-quantity="${item.id}">
          </label>
          <strong class="cart-subtotal">${money(calculateItemSubtotal(item.price, item.quantity))}</strong>
          <button class="remove-button" type="button" data-remove="${item.id}">Remove</button>
        </div>
      `).join("");
    }

    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + calculateItemSubtotal(item.price, item.quantity), 0
    );
    const discount = calculateDiscount(subtotal);
    const taxableAmount = subtotal - discount;
    const gst = calculateGST(taxableAmount);
    const finalTotal = taxableAmount + gst;

    if (cartCount) cartCount.textContent = itemCount;
    if (subtotalOutput) subtotalOutput.textContent = money(subtotal);
    if (discountOutput) discountOutput.textContent = "− " + money(discount);
    if (gstOutput) gstOutput.textContent = money(gst);
    if (finalTotalOutput) finalTotalOutput.textContent = money(finalTotal);

    checkoutBtn.disabled = cart.length === 0;
    if (discountBtn) {
      discountBtn.textContent = discountApplied ? "Remove Discount" : "Apply 10% Discount";
      discountBtn.disabled = cart.length === 0;
    }
  }

  // Add-to-cart buttons.
  foodGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".add-button");
    if (!button) return;
    addToCart(button.dataset.id);
  });

  // Quantity changes and remove buttons.
  cartItems.addEventListener("change", function (event) {
    if (!event.target.matches("[data-quantity]")) return;

    const id = event.target.dataset.quantity;
    const quantity = Math.max(1, Math.min(99, Number(event.target.value) || 1));
    const item = cart.find(cartItem => cartItem.id === id);

    if (item) {
      item.quantity = quantity;
      renderCart();
    }
  });

  cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("[data-remove]");
    if (!button) return;

    cart = cart.filter(item => item.id !== button.dataset.remove);
    renderCart();
  });

  // Search food items using the input event.
  if (foodSearch) {
    foodSearch.addEventListener("input", function () {
      const query = foodSearch.value.trim().toLowerCase();
      let visibleCount = 0;

      foodGrid.querySelectorAll(".food-card").forEach(card => {
        const matches = card.dataset.name.toLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) visibleCount++;
      });

      if (noResults) noResults.hidden = visibleCount !== 0;
    });
  }

  // Automatically trigger the first Add to Cart button using click().
  if (autoAddBtn) {
    autoAddBtn.addEventListener("click", function () {
      const firstAddButton = foodGrid.querySelector(".add-button");
      if (firstAddButton) firstAddButton.click();
    });
  }

  // Apply or remove the discount.
  if (discountBtn) {
    discountBtn.addEventListener("click", function () {
      discountApplied = !discountApplied;
      renderCart();
    });
  }

  // Place order using confirm(), prompt() and alert().
  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) return;

    const confirmed = confirm("Do you want to place your order?");
    if (!confirmed) {
      if (orderMessage) orderMessage.textContent = "Order cancelled.";
      return;
    }

    const customerName = prompt("Please enter your name:");
    if (customerName === null || customerName.trim() === "") {
      alert("Please enter your name. The order was not placed.");
      return;
    }

    const total = finalTotalOutput ? finalTotalOutput.textContent : "";
    const orderedItems = cart.map(item => `${item.name} × ${item.quantity}`).join(", ");

    if (orderMessage) {
      orderMessage.textContent = `Thank you, ${customerName.trim()}! Your order has been placed.`;
    }

    alert(`Thank you, ${customerName.trim()}!\nYour order has been placed successfully.\nTotal: ${total}`);
    document.dispatchEvent(new CustomEvent("orderPlaced", {
      detail: { customerName: customerName.trim(), items: orderedItems, total }
    }));

    cart = [];
    discountApplied = false;
    renderCart();
  });

  // Keyboard event demonstration.
  document.addEventListener("keydown", function (event) {
    if (keyOutput) keyOutput.textContent = "Last key: " + event.key;
  });

  // Custom cart update event.
  document.addEventListener("cartUpdated", function (event) {
    console.log("Cart updated:", event.detail);
  });

  // IIFE initializes the application when the page loads.
  renderCart();
  console.log(canteenName + " initialized successfully.");
})();
