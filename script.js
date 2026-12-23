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
                <a href="./user_profile.html?id=${product.seller_id}">Seller Profile</a>
            `;
            productsContainer.appendChild(productDiv);
        });
    });

const chatLauncher = document.querySelector('.chat-launcher');
const chatPanel = document.querySelector('.chat-panel');
const chatClose = document.querySelector('.chat-close');
const chatForm = document.querySelector('.chat-form');
const chatInput = chatForm.querySelector('input');
const chatMessages = document.querySelector('.chat-messages');

function setChatOpen(isOpen) {
    chatPanel.classList.toggle('is-open', isOpen);
    chatPanel.setAttribute('aria-hidden', String(!isOpen));
    chatLauncher.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
        chatInput.focus();
    }
}

chatLauncher.addEventListener('click', () => {
    setChatOpen(!chatPanel.classList.contains('is-open'));
});

chatClose.addEventListener('click', () => setChatOpen(false));

chatForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) {
        return;
    }

    const messageElement = document.createElement('div');
    messageElement.className = 'chat-message chat-message--user';
    messageElement.innerHTML = `
        <div class="chat-message__bubble">
            <p>${escapeHtml(message)}</p>
            <time>Now</time>
        </div>
    `;
    chatMessages.appendChild(messageElement);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
});

function escapeHtml(value) {
    const element = document.createElement('div');
    element.textContent = value;
    return element.innerHTML;
}