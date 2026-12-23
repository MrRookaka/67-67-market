let db_url = "https://raw.githubusercontent.com/MrRookaka/67-67-market-db/refs/heads/main/db.json";
let id = new URLSearchParams(window.location.search).get("id");

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        let user = data.users.find(user => user.seller_id == id);
        console.log(user);
        document.querySelector(".user-profile").innerHTML =
            `<img src="${user.photo_url}">
            <h2>${user.name} ${user.surname}</h2>
            <p>Balance: ${user.balance}</p>`;

        let productsByUser = data.products.filter(product => product.id == id);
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
