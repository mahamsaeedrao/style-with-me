
// VISUAL EFFECTS AND ANIMATIONS

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".heading, .category, .product, .about")
        .forEach(el => {
            el.classList.add("reveal");
        });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal")
        .forEach(el => observer.observe(el));

});


// TOAST MESSAGE

function showToast(message) {

    const oldToast = document.querySelector(".toast");

    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");

    toast.className = "toast";
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2600);

}


// PRODUCT DATABASE

let products = [

    {
        id: 1,
        name: "Golden Pendant Necklace",
        category: "Necklaces",
        price: 6500,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjnxaJryhRgqwQEq5iq0Wq6KjgzNSN2EnXIgN8un21sw&s=10"
    },

    {
        id: 2,
        name: "Classic Solitaire Ring",
        category: "Rings",
        price: 4200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVGYyMlZS5YtblhBa74BHVCZ_COZAbTQclZjQsdFPr0w&s=10"
    },

    {
        id: 3,
        name: "Heritage Classic Watch",
        category: "Watches",
        price: 4500,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
    },

    {
        id: 4,
        name: "Golden Charm Bracelet",
        category: "Bracelets",
        price: 1500,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500"
    },

    {
        id: 5,
        name: "Pearl Elegance Necklace",
        category: "Necklaces",
        price: 3200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpdxzBf9Wi-pWbVVtmQojFB5nsTOoJ0aureHM_S6F7wQ&s=10"
    },

    {
        id: 6,
        name: "Modern Gold Ring",
        category: "Rings",
        price: 1200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQyc3A6dcEA7hkE-oeowwGl3Uo2SCy-2Kew1uKr_80SA&s=10"
    },

    {
        id: 7,
        name: "Elegant Hoop Earrings",
        category: "Earrings",
        price: 1000,
        image: "https://th.bing.com/th/id/OIP.lFuGX7sc2cPUuqYYrBBQ6AHaHa?w=202&h=200&c=7&r=0&o=7&pid=1.7&rm=3"
    },

    {
        id: 8,
        name: "Luxury Signature Watch",
        category: "Watches",
        price: 5600,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2JvC7v_ST2odnFzN1p5Tovt5v4a6IOYzGjEelacttiw&s=10"
    },

    {
        id: 9,
        name: "Oval Wedding Ring",
        category: "Rings",
        price: 1600,
        image: "https://th.bing.com/th/id/OIP.RPR7eEfZE_iAadWQbWg1KwHaHa?w=183&h=183&c=7&r=0&o=7&pid=1.7&rm=3"
    },

    {
        id: 10,
        name: "Black Riamond Ring",
        category: "Rings",
        price: 10000,
        image: "https://tse2.mm.bing.net/th/id/OIP.dRJErvwOn5I7mIhj1LEaXgHaGO?r=0&pid=ImgDet&w=191&h=160&c=7&o=7&rm=3"
    }

];


let cart = {};
let orders = [];
let currentCategory = "All";


// DISPLAY PRODUCTS

function displayProducts() {

    let search = document.getElementById("search").value.toLowerCase();

    let list = products.filter(p => {

        let categoryMatch =
            currentCategory === "All" ||
            p.category === currentCategory;

        let searchMatch =
            p.name.toLowerCase().includes(search);

        return categoryMatch && searchMatch;

    });

    let sorting = document.getElementById("sorting").value;

    if (sorting === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sorting === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    document.getElementById("productList").innerHTML =

        list.map(p => `

            <div class="product">

                <img src="${p.image}" alt="${p.name}">

                <h3>${p.name}</h3>

                <p>Rs. ${p.price.toLocaleString()}</p>

                <button onclick="addToCart(${p.id})">
                    Add to Cart
                </button>

            </div>

        `).join("");


    document.querySelectorAll("#productList .product")
        .forEach((el, index) => {

            el.classList.add("reveal");

            setTimeout(() => {
                el.classList.add("visible");
            }, 45 * index);

        });

}


// FILTER PRODUCTS

function filterProducts(category, button) {

    currentCategory = category;

    document.querySelectorAll(".filters button")
        .forEach(b => b.classList.remove("active"));

    if (button) {

        button.classList.add("active");

    } else {

        document.querySelectorAll(".filters button")
            .forEach(b => {

                if (b.textContent === category) {
                    b.classList.add("active");
                }

            });

    }

    displayProducts();

    document.getElementById("shop").scrollIntoView();

}


// ADD TO CART

function addToCart(id) {

    cart[id] = (cart[id] || 0) + 1;

    updateCartCount();

    showToast("Added to your cart successfully.");

}


// UPDATE CART COUNT

function updateCartCount() {

    let count = Object.values(cart)
        .reduce((a, b) => a + b, 0);

    document.getElementById("cartCount").textContent = count;

}


// SHOW CART

function showCart() {

    let html = "";
    let total = 0;

    Object.keys(cart).forEach(id => {

        let p = products.find(x => x.id == id);

        let quantity = cart[id];

        total += p.price * quantity;

        html += `

            <div class="cart-item">

                <img src="${p.image}">

                <div>

                    <h4>${p.name}</h4>

                    <p>Rs. ${p.price}</p>

                    <button onclick="changeQuantity(${id},-1)">−</button>

                    ${quantity}

                    <button onclick="changeQuantity(${id},1)">+</button>

                    <button onclick="removeItem(${id})">Remove</button>

                </div>

            </div>

        `;

    });

    document.getElementById("cartItems").innerHTML =
        html || "<p>Your cart is empty.</p>";

    document.getElementById("total").textContent =
        "Total: Rs. " + total.toLocaleString();

    document.getElementById("cartPanel").style.display = "block";

}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    cart[id] += amount;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    updateCartCount();

    showCart();

}


// REMOVE ITEM

function removeItem(id) {

    delete cart[id];

    updateCartCount();

    showCart();

}


// CHECKOUT

function checkout() {

    if (Object.keys(cart).length === 0) {

        alert("Your cart is empty!");

        return;

    }

    closePanels();

    document.getElementById("checkoutPanel")
        .style.display = "block";

}


// CHECKOUT FORM

document.getElementById("checkoutForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        let form = new FormData(this);

        let orderID = "SWM" +
            Math.random().toString(36).substring(2, 8).toUpperCase();

        let total = 0;

        let items = Object.keys(cart).map(id => {

            let p = products.find(x => x.id == id);

            total += p.price * cart[id];

            return {

                name: p.name,

                quantity: cart[id]

            };

        });

        orders.push({

            id: orderID,

            name: form.get("name"),

            phone: form.get("phone"),

            address: form.get("address"),

            payment: form.get("payment"),

            items: items,

            total: total,

            status: "Order Received"

        });

        cart = {};

        updateCartCount();

        this.reset();

        closePanels();

        alert(
            "Order placed successfully!\n" +
            "Your Order ID: " + orderID
        );

    });


// TRACK ORDER

function trackOrder() {

    closePanels();

    document.getElementById("trackPanel")
        .style.display = "block";

}


// FIND ORDER

function findOrder() {

    let id = document.getElementById("orderID")
        .value.trim().toLowerCase();

    let order = orders.find(o =>
        o.id.toLowerCase() === id
    );

    if (order) {

        document.getElementById("trackResult").innerHTML = `

            <h3>Order Found!</h3>

            <p>Order ID: ${order.id}</p>

            <p>Customer: ${order.name}</p>

            <p>Total: Rs. ${order.total}</p>

            <p>Status: ${order.status}</p>

        `;

    } else {

        document.getElementById("trackResult")
            .textContent = "Order not found!";

    }

}


// ADMIN DASHBOARD

function admin() {

    closePanels();

    document.getElementById("adminPanel")
        .style.display = "block";

    let content = `

        <h3>Store Overview</h3>

        <p>Total Products: ${products.length}</p>

        <p>Total Orders: ${orders.length}</p>

        <br>

        <h3>Manage Products</h3>

        <button class="btn" onclick="addProduct()">
            Add Product
        </button>

        <br><br>

        <h3>Manage Orders</h3>

    `;

    orders.forEach(o => {

        content += `

            <div style="border-bottom:1px solid #ccc;padding:12px 0">

                <b>${o.name}</b>

                <p>Order ID: ${o.id}</p>

                <p>Total: Rs. ${o.total}</p>

                <select onchange="updateStatus('${o.id}',this.value)">

                    ${[
                        "Order Received",
                        "Processing",
                        "Shipped",
                        "Out for Delivery",
                        "Delivered",
                        "Cancelled"
                    ].map(s =>

                        `<option ${o.status === s ? "selected" : ""}>${s}</option>`

                    ).join("")}

                </select>

            </div>

        `;

    });

    document.getElementById("adminContent")
        .innerHTML = content;

}


// ADD PRODUCT

function addProduct() {

    let name = prompt("Enter product name:");

    if (!name) return;

    let category = prompt(
        "Enter category: Necklaces, Rings, Watches, Bracelets, Earrings"
    );

    let price = Number(prompt("Enter product price:"));

    if (!category || !Number.isFinite(price) || price <= 0) {

        alert("Please enter a valid category and price.");

        return;

    }

    products.push({

        id: Date.now(),

        name: name,

        category: category,

        price: price,

        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500"

    });

    displayProducts();

    admin();

}


// UPDATE ORDER STATUS

function updateStatus(id, status) {

    let order = orders.find(o => o.id === id);

    if (order) {

        order.status = status;

        alert("Order status updated!");

    }

}


// CLOSE PANELS

function closePanels() {

    document.querySelectorAll(".panel")
        .forEach(panel => panel.style.display = "none");

}


// INITIALIZE WEBSITE

displayProducts();
