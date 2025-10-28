const menus = {
  "Spice Garden": [
    { name: "Butter Chicken", price: 250, image: "images/butter_chicken.jpg" },
    { name: "Paneer Tikka", price: 200, image: "images/paneer_tikka.jpg" },
    { name: "Chicken Biryani", price: 220, image: "images/chicken_biryani.jpg" },
    { name: "Garlic Naan", price: 60, image: "images/garlic_naan.jpg" },
    { name: "Gulab Jamun", price: 90, image: "images/gulab_jamun.jpg" }
  ],
  "Pizza Palace": [
    { name: "Margherita Pizza", price: 250, image: "images/margherita_pizza.jpg" },
    { name: "Cheese Burst", price: 300, image: "images/cheese_burst.jpg" },
    { name: "Veggie Delight", price: 280, image: "images/veggie_delight.jpg" },
    { name: "Garlic Bread", price: 150, image: "images/garlic_bread.jpg" },
    { name: "Choco Lava Cake", price: 120, image: "images/choco_lava_cake.jpg" }
  ],
  "Sushi World": [
    { name: "California Roll", price: 400, image: "images/california_roll.jpg" },
    { name: "Salmon Nigiri", price: 450, image: "images/salmon_nigiri.jpg" },
    { name: "Tempura Roll", price: 380, image: "images/tempura_roll.jpg" },
    { name: "Tuna Sashimi", price: 420, image: "images/tuna_sashimi.jpg" },
    { name: "Miso Soup", price: 160, image: "images/miso_soup.jpg" },
  ]
};

function renderMenu() {
  const params = new URLSearchParams(window.location.search);
  const restaurant = params.get('restaurant');
  const title = document.getElementById('restaurant-name');
  const menuDiv = document.getElementById('menu-items');

  if (!restaurant || !menus[restaurant]) return;
  
  title.textContent = restaurant + " Menu";
  
 
  menuDiv.innerHTML = menus[restaurant].map(item =>
    `<div class='card menu-item'>
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button class='btn add-to-cart' data-name='${item.name}' data-price='${item.price}'>Add to Cart</button>
     </div>`
  ).join('');
  
  attachAddToCart();
}


// ... (The rest of the JS code for attachAddToCart, cart page logic, etc.)

function attachAddToCart() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push({ name, price });
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(`${name} added to cart!`);
    });
  });
}

if (document.getElementById('menu-items')) renderMenu();

// Cart page
const cartContainer = document.getElementById('cart-items');
if (cartContainer) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartContainer.innerHTML = cart.map(item =>
      `<div class='cart-item'><p>${item.name} - ₹${item.price}</p></div>`
    ).join('');
  }
  const total = cart.reduce((sum, i) => sum + i.price, 0);
  document.getElementById('total-price').textContent = `Total: ₹${total}`;
  document.getElementById('place-order').addEventListener('click', () => {
    if (cart.length === 0) alert('Cart empty!');
    else {
      alert('Order placed successfully! 🎉');
      localStorage.removeItem('cart');
      window.location.href = 'reviews.html?order=success';
    }
  });
}

// Reviews page auto-popup
if (window.location.search.includes('order=success')) {
  setTimeout(() => alert('Please share your review about your order 😊'), 800);
}
