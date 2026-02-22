const container = document.getElementById('plush-container');
const productDetails = document.getElementById('product-details');

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if (container) {
    fetch('/api/plushies')
        .then(res => res.json())
        .then(data => {
            data.forEach(plush => {
                const card = document.createElement('div');
                card.classList.add('card');

                card.innerHTML = `
                    <img src="${plush.image}" alt="${plush.name}">
                    <h2>${plush.name} ${plush.emoji}</h2>
                    <p>${plush.price}</p>
                    <a class="button" href="/product.html?id=${plush.id}">View Details</a>
                `;

                container.appendChild(card);
            });
        });
}

if (productDetails && id) {
    fetch(`/api/plushies?id=${id}`)
        .then(res => res.json())
        .then(plush => {
            document.getElementById('product-title').textContent = `${plush.name} ${plush.emoji}`;

           productDetails.innerHTML = `
    <div class="detail-card">
        <div class="detail-image">
            <img src="${plush.image}" alt="${plush.name}">
        </div>
        <div class="detail-info">
            <h2>${plush.name} ${plush.emoji}</h2>
            <h3>${plush.price}</h3>
            <p>${plush.description}</p>
            <a class="button" href="/">Back to Home</a>
        </div>
    </div>
`;
        });
}