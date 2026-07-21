const app = document.getElementById("app");

// Product Data

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 49999,
        icon: "💻"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 19999,
        icon: "📱"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1999,
        icon: "🎧"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 2999,
        icon: "⌚"
    },
    {
        id: 5,
        name: "Camera",
        price: 34999,
        icon: "📷"
    },
    {
        id: 6,
        name: "Keyboard",
        price: 1499,
        icon: "⌨️"
    }
];


// Home Page

function showHome() {

    app.innerHTML = `
        <section class="hero">

            <h1>Welcome to ShopZone</h1>

            <p>
                Discover quality products at
                affordable prices.
            </p>

            <a href="#products"
               class="btn">
                View Products
            </a>

        </section>
    `;
}


// Products Page

function showProducts() {

    let productHTML = "";

    products.forEach(function(product) {

        productHTML += `
            <article class="product-card">

                <div class="product-icon">
                    ${product.icon}
                </div>

                <h2>${product.name}</h2>

                <p>
                    High-quality ${product.name}
                    available at the best price.
                </p>

                <p class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    onclick="viewProduct(${product.id})">
                    View Product
                </button>

            </article>
        `;
    });


    app.innerHTML = `
        <h1 class="page-title">
            Our Products
        </h1>

        <section class="product-grid">
            ${productHTML}
        </section>
    `;
}


// Product Details

function viewProduct(id) {

    const product = products.find(
        function(item) {
            return item.id === id;
        }
    );

    if (!product) {
        return;
    }

    app.innerHTML = `
        <section class="hero">

            <div class="product-icon">
                ${product.icon}
            </div>

            <h1>${product.name}</h1>

            <p>
                Explore our high-quality
                ${product.name}.
            </p>

            <p class="price">
                ₹${product.price.toLocaleString("en-IN")}
            </p>

            <a href="#products"
               class="btn">
                Back to Products
            </a>

        </section>
    `;
}


// About Page

function showAbout() {

    app.innerHTML = `
        <section class="about">

            <h1>About ShopZone</h1>

            <p>
                ShopZone is a modern e-commerce
                product catalog created using
                HTML, CSS and JavaScript.
            </p>

            <p>
                The application uses a modular
                design, responsive layout and
                client-side navigation.
            </p>

        </section>
    `;
}


// Client-Side Router

function router() {

    const route =
        window.location.hash.substring(1)
        || "home";

    if (route === "products") {

        showProducts();

    } else if (route === "about") {

        showAbout();

    } else {

        showHome();

    }
}


// Detect URL Change

window.addEventListener(
    "hashchange",
    router
);


// Load Initial Page

window.addEventListener(
    "DOMContentLoaded",
    router
);