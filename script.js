let db_url = "https://raw.githubusercontent.com/MrRookaka/67-67-market-db/refs/heads/main/db.json";
let productsContainer = document.querySelector('.products');

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        console.log(data);
        let products = data.products;
        products.forEach(product => {
            let productDiv = document.createElement('div');
            productDiv.classList.add('product');
            productDiv.innerHTML = `
                <h2>${product.name}</h2>
                <img src="${product.image_url}" alt="${product.name}">
                <p>${product.description}</p>
                <p>Price: $${product.price}</p>
                <a href="#">Seller Profile</a>
            `;
            productsContainer.appendChild(productDiv);
        });
    });