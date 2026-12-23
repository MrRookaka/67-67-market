let db_url = "https://raw.githubusercontent.com/MrRookaka/67-67-market-db/refs/heads/main/db.json";
let id = new URLSearchParams(window.location.search).get("id");

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        let user = data.users.find(user => user.id == id);
        console.log(user);
        document.querySelector(".user-profile").innerHTML =
            `<img src="${user.photo_url}">
            <h2>${user.name} ${user.surname}</h2>
            <p>Balance: ${user.balance}</p>`;
    });
