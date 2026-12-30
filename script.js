let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCartUI();
}

function updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const totalElement = document.getElementById('total-price');

    if (cart.length === 0) {
        cartContainer.innerHTML = 'السلة فارغة حالياً.';
        return;
    }

    cartContainer.innerHTML = '';
    cart.forEach((item, index) => {
        cartContainer.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>${item.price} ج.م <button onclick="removeItem(${index})" style="background:red;color:white;border:none;padding:2px 6px;cursor:pointer;margin-right:8px;">X</button></span>
            </div>
        `;
    });

    totalElement.innerText = total;
}

function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCartUI();
}

function sendOrder() {
    const name = document.getElementById('customer-name').value.trim();
    const address = document.getElementById('customer-address').value.trim();

    if (cart.length === 0) {
        alert('يرجى إضافة عطر واحد على الأقل للسلة.');
        return;
    }
    if (!name || !address) {
        alert('يرجى إدخال الاسم والعنوان لإتمام الطلب.');
        return;
    }

    let orderDetails = `مرحباً ElnozahyPerfumes، أرغب في طلب:\n`;
    cart.forEach(item => {
        orderDetails += `- ${item.name} (${item.price} ج.م)\n`;
    });
    orderDetails += `\nالإجمالي: ${total} ج.م\nالاسم: ${name}\nالعنوان: ${address}`;

    const phoneNumber = "201000000000";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderDetails)}`;

    window.open(whatsappURL, '_blank');
}