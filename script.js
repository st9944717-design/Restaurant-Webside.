
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Menu Category Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.category;

        foodCards.forEach(card => {
            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});

// Shopping Cart
let cart = [];

// Add Food to Cart
function orderFood(foodName) {

    const card = [...document.querySelectorAll(".food-card")]
        .find(item =>
            item.querySelector("h3").textContent === foodName
        );

    if (!card) return;

    const price = Number(
        card.querySelector("h4").textContent
            .replace(/[₹,]/g, "")
    );

    const existingItem = cart.find(
        item => item.name === foodName
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: foodName,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Display Cart
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let totalItems = 0;
    let subtotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        totalItems += item.quantity;
        subtotal += itemTotal;

        const div = document.createElement("div");

        div.className = "cart-item";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `Price: ₹${item.price}`;

        const quantityControls = document.createElement("div");
        quantityControls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        decrease.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        increase.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        quantityControls.append(
            decrease, quantity, increase
        );

        const itemTotalText = document.createElement("p");
        itemTotalText.textContent = `Total: ₹${itemTotal}`;

        details.append(
            heading,
            price,
            quantityControls,
            itemTotalText
        );

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeItem(index);
        });

        div.append(details, remove);

        cartItems.appendChild(div);
    });

    // Billing Calculation
    const gst = subtotal * 0.05;
    const grandTotal = subtotal + gst;

    document.getElementById("totalItems").textContent =
        totalItems;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("grandTotal").textContent =
        grandTotal.toFixed(2);
}

// Change Quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove Item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add some food.");
        return;
    }

    let subtotal = 0;
    let bill = "🍽 SPICE GARDEN\n";
    bill += "-------- BILL --------\n\n";

    cart.forEach(item => {

        const amount = item.price * item.quantity;

        subtotal += amount;

        bill += `${item.name}\n`;
        bill += `${item.quantity} x ₹${item.price}`;
        bill += ` = ₹${amount}\n\n`;
    });

    const gst = subtotal * 0.05;
    const grandTotal = subtotal + gst;

    bill += "----------------------\n";
    bill += `Subtotal: ₹${subtotal.toFixed(2)}\n`;
    bill += `GST (5%): ₹${gst.toFixed(2)}\n`;
    bill += `Grand Total: ₹${grandTotal.toFixed(2)}\n`;
    bill += "----------------------\n";
    bill += "Thank you for visiting Spice Garden!";

    alert(bill);

    cart = [];
    displayCart();
}

// Contact Form
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been received.");

        this.reset();
    });

// Initialize Cart
displayCart();
