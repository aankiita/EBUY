let cart = [];
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 79999, image: "laptop1.jpg" },
    { id: 2, name: "Smartphone", category: "Electronics", price: 45999, image: "Smartphone.jpg" },
    { id: 3, name: "Tshirt", category: "Clothing", price: 499, image: "tshirt.jpg" },
    { id: 4, name: "Dumbbells", category: "Home", price: 500, image: "DUMBELL.jpg" },
    { id: 5, name: "Bluetooth Earbuds", category: "Accessories", price: 1500, image: "earbuds.webp" },
    { id: 6, name: "Shampoo", category: "BodyCare", price: 799, image: "Shampoo.jpg" },
    { id: 7, name: "Sunscream", category: "BodyCare", price: 299, image: "Sunscream.webp" },
    { id: 8, name: "Belt", category: "Clothing", price: 799, image: "Belt.jpg" },
    { id: 9, name: "Boot", category: "Clothing", price: 999, image: "Boot.webp" },
    { id: 10, name: "Headphones", category: "Accessories", price: 1999, image: "headphone.webp" },
    { id: 11, name: "Necklace", category: "Access", price: 5999, image: "Neck Lace.jpg" },
    { id: 12, name: "Sofa", category: "Home", price: 39999, image: "Sofa.jpg" },
    { id: 13, name: "Jeans", category: "Clothing", price: 1499, image: "jeans.jpeg" },
    { id: 14, name: "Smartwatch", category: "Accessories", price: 6999, image: "smartwatch2.png" },
    { id: 15, name: "BodyLotion", category: "BodyCare", price: 349, image: "Bodylotion.jpg" },
    { id: 16, name: "Shoes", category: "Clothing", price: 1999, image: "shoe.jpg" },
    { id: 17, name: "Tablet", category: "Electronics", price: 21999, image: "tablet.jpeg" },
    { id: 18, name: "Sunglasses", category: "Accessories", price: 299, image: "sunglass1.jpg" },
    { id: 19, name: "Blender", category: "Home", price: 3499, image: "blender.jpg" },
    { id: 20, name: "Jacket", category: "Clothing", price: 2999, image: "leatherjackets.jpg" },
    { id: 21, name: "Wireless Speaker", category: "Accessories", price: 2999, image: "bluethooth.jpg" },
    { id: 22, name: "Oven", category: "Home", price: 15999, image: "Oven.jpg" },
    { id: 23, name: "Backpack", category: "Accessories", price: 1599, image: "bag.jpg" },
    { id: 24, name: "Air Conditionar", category: "Electronics", price: 30000, image: "Ac.webp" },
    { id: 25, name: "FaceWash", category: "BodyCare", price: 199, image: "FaceWash.webp" },
    { id: 26, name: "Lehenga", category: "Clothing", price: 3000, image: "Lehengs.webp" },
    { id: 27, name: "MaxiDress", category: "Clothing", price: 2499, image: "Gown.jpeg" },
    { id: 28, name: "HairOil", category: "BodyCare", price: 249, image: "HairOil.png" },
    { id: 29, name: "Refrigerator", category: "Home", price: 24999, image: "refrigerator.jpg" },
    { id: 30, name: "Umbrella", category: "Home", price: 699, image: "Umbrella.jpg" },
    { id: 31, name: "hand chain", category: "Clothing", price: 299, image: "Braclet.webp" },
    { id: 32, name: "Heater", category: "Electronics", price: 6999, image: "heater.jpg" },
    { id: 33, name: "Geyser", category: "Electronics", price: 4599, image: "gyser.jpg" },
    { id: 34, name: "Matress", category: "Home", price: 9999, image: "mattress.jpg" },
    { id: 35, name: "Vase", category: "Home", price: 999, image: "Vase.jpeg" },
    { id: 36, name: "Trolley", category: "Home", price: 5999, image: "trolley.jpeg" },
];


document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
});

function displayProducts(productsList) {
    const productContainer = document.getElementById("product-list");
    productContainer.innerHTML = "";
    productsList.forEach(product => {
        const productElement = document.createElement("div");
        productElement.classList.add("product-card");
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onclick="enlargeImage('${product.image}')">
            <h2>${product.name}</h2>
            <p>Price: ₹${product.price}</p>
            <button class="buy-btn" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
        `;
        productContainer.appendChild(productElement);
    });
}

function enlargeImage(imageSrc) {
    document.getElementById("overlay-img").src = imageSrc;
    document.getElementById("overlay").style.display = "flex";
}

function closeOverlay() {
    document.getElementById("overlay").style.display = "none";
}



function searchProducts() {
    let searchInput = document.getElementById("search-input").value.toLowerCase().trim();
    
    let filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchInput)
    );

    displayProducts(filteredProducts);
}




document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
    checkLoginStatus();
});


const users = [
    { username: "admin", password: "1234" },
    { username: "user", password: "password" }
];

function toggleLoginModal() {
    let modal = document.getElementById("login-modal");
    modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    let user = users.find(user => user.username === username && user.password === password);

    if (user) {
        localStorage.setItem("loggedInUser", username);
        toggleLoginModal();
        checkLoginStatus();
        alert("Login successful!");
    } else {
        alert("Invalid username or password!");
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    checkLoginStatus();
}

function checkLoginStatus() {
    let user = localStorage.getItem("loggedInUser");
    let loginBtn = document.getElementById("login-btn");
    let logoutBtn = document.getElementById("logout-btn");

    if (user) {
        loginBtn.style.display = "none";
        logoutBtn.style.display = "block";
    } else {
        loginBtn.style.display = "block";
        logoutBtn.style.display = "none";
    }
}


function addToCart(productName, productPrice) {
    let cartItem = cart.find(item => item.name === productName);

    if (cartItem) {
        cartItem.quantity += 1; 
    } else {
        cart.push({ name: productName, price: productPrice, quantity: 1 });
    }

    updateCartUI();
}

function updateCartUI() {
    let cartList = document.getElementById("cart-list");
    let cartTotal = document.getElementById("cart-total");
    let cartCount = document.getElementById("cart-count");
    
    cartList.innerHTML = ""; 
    let totalPrice = 0;
    let totalItems = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerHTML = `${item.name} (₹${item.price}) x ${item.quantity} 
            <button onclick="removeFromCart('${item.name}')">Remove</button>`;
        cartList.appendChild(li);

        totalPrice += item.price * item.quantity;
        totalItems += item.quantity;
    });

    cartTotal.innerText = totalPrice;
    cartCount.innerText = totalItems;
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartUI();
}


function addToCart(product, price) {
    cart.push({ product, price });
    updateCart();
}

function updateCart() {
    let cartList = document.getElementById("cart-list");
    let cartTotal = document.getElementById("cart-total");
    let cartCount = document.getElementById("cart-count");
    
    cartList.innerHTML = "";
    let total = 0;
    
    cart.forEach(item => {
        let listItem = document.createElement("li");
        listItem.textContent = `${item.product} - ₹${item.price}`;
        cartList.appendChild(listItem);
        total += item.price;
    });
    
    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

function toggleCart() {
    let cartSection = document.getElementById("cart-section");
    cartSection.style.display = cartSection.style.display === "none" ? "block" : "none";
}


function filterProducts(category) {
    let filtered = category === 'all' ? products : products.filter(p => p.category === category);
    displayProducts(filtered);
}
