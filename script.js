// === Загальні змінні ===
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// === Функція оновлення лічильника корзини ===
function updateCartCount() {
    const uniqueCount = new Set(cart.map(item => item.name)).size;
    const countEl = document.getElementById("cartCount");
    if (countEl) countEl.textContent = uniqueCount;
    localStorage.setItem("cart", JSON.stringify(cart));
}

// === Головна сторінка (index.html) ===
if (document.getElementById("cartIcon")) {
    const cartIcon = document.getElementById("cartIcon");
    const quantityModal = document.getElementById("quantityModal");
    const successModal = document.getElementById("successModal");
    const quantityInput = document.getElementById("quantityInput");
    const addToCartBtn = document.getElementById("addToCartBtn");
    const cancelBtn = document.getElementById("cancelBtn");
    const goToCartBtn = document.getElementById("goToCartBtn");
    const continueShoppingBtn = document.getElementById("continueShoppingBtn");

    // Клік по іконці корзини
    cartIcon.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Корзина пуста");
        } else {
            window.location.href = "cart.html";
        }
    });

    // Додавання товару
    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;
            const price = parseFloat(btn.dataset.price);

            // Показуємо модальне вікно з кількістю
            quantityModal.style.display = "flex";

            // Підтвердження кількості
            const confirmAdd = () => {
                const qty = parseInt(quantityInput.value) || 1;
                cart.push({ name, price, quantity: qty });
                updateCartCount();
                quantityModal.style.display = "none";
                successModal.style.display = "flex";
            };

            addToCartBtn.onclick = confirmAdd;
            cancelBtn.onclick = () => quantityModal.style.display = "none";
        });
    });

    // Кнопки після успішного додавання
    goToCartBtn.onclick = () => window.location.href = "cart.html";
    continueShoppingBtn.onclick = () => successModal.style.display = "none";
}

// === Сторінка корзини (cart.html) ===
if (document.getElementById("cartItems")) {
    const cartItemsContainer = document.getElementById("cartItems");
    const totalSumEl = document.getElementById("totalSum");

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p style='text-align:center; padding:40px; color:#999;'>Корзина пуста</p>";
    } else {
        let total = 0;
        cart.forEach(item => {
            const sum = item.price * item.quantity;
            total += sum;

            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div>
                    <h3>${item.name}</h3>
                    <p>Ціна: ${item.price} $ × ${item.quantity} шт.</p>
                </div>
                <div><strong>${sum.toFixed(2)} $</strong></div>
            `;
            cartItemsContainer.appendChild(div);
        });

        totalSumEl.textContent = total.toFixed(2);
        document.getElementById("cartTotal").style.display = "block";
    }

    // Кнопка "Оплатити" – просто сповіщення
    document.getElementById("payBtn").addEventListener("click", () => {
        alert("Дякуємо за покупку!");
        localStorage.removeItem("cart");
        location.reload();
    });
}

// Ініціалізація при завантаженні сторінки
updateCartCount();