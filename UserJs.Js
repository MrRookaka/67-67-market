let db_url = "https://raw.githubusercontent.com/MrRookaka/67-67-market-db/refs/heads/main/db.json";
let id = new URLSearchParams(window.location.search).get("id");

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        const profileContainer = document.querySelector(".user-profile");
        if (id === null) {
            profileContainer.textContent = "User ID is missing.";
            return;
        }

        const user = data.users.find(user => String(user.seller_id) === id);
        if (!user) {
            profileContainer.textContent = "User not found.";
            return;
        }

        profileContainer.innerHTML =
            `<img src="${user.photo_url}">
            <h2>${user.name} ${user.surname}</h2>
            <p>Balance: ${user.balance}</p>`;

        const productsByUser = data.products.filter(
            product => String(product.seller_id) === id
        );
        productsByUser.forEach(product => {
            let productDiv = document.createElement('div');
            productDiv.classList.add('product');
            productDiv.innerHTML = `
                <h2>${product.name}</h2>
                <img src="${product.image_url}" alt="${product.name}">
                <p>${product.description}</p>
                <p>Price: $${product.price}</p>
                <a href="./user_profile.html?id=${product.seller_id}">Seller Profile</a>
            `;
            document.querySelector(".user-products").appendChild(productDiv);
        });
    });
