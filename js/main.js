const btn = document.getElementById('toggle-btn');
const status = document.getElementById('car-status');
const price = document.getElementById('car-price');

let isAvailable = true;

btn.addEventListener('click', () => {
    isAvailable = !isAvailable;

    if (isAvailable) {
        status.textContent = 'В наличии';
        price.textContent = '12 000 000 ₽';
    } else {
        status.textContent = 'Продано';
        price.textContent = '10 500 000 ₽';
    }
});
