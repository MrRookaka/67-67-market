let db_url = "https://raw.githubusercontent.com/MrRookaka/67-67-market-db/refs/heads/main/db.json";
let productsContainer = document.querySelector('.products');

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        // Process the fetched data
        console.log(data);
        let products = data.products; // Assuming the JSON has a "products" array
        products.forEach(product => {
            // Create a new div for each product
            let productDiv = document.createElement('div');
            productDiv.classList.add('product');
            productDiv.innerHTML = `
        <h2>${product.name}</h2>
        <p>Price: $${product.price}</p>
        <p>${product.description}</p>
      `;
      productsContainer.appendChild(productDiv);
        });
    });


