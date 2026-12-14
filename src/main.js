import { home } from './pages/home.js';
import { products } from './pages/products.js';
import { cart } from './pages/cart.js';
import { admin } from './pages/admin.js';

const notFound = () => `
  <h1>404 - ไม่พบหน้า</h1>
  <p>ไม่มีหน้าที่คุณค้นหา</p>
  <a href="/" data-link><button>กลับหน้าแรก</button></a>
`;

window.orders = [];

window.addOrder = (name, price) => {
  window.orders.push({ name, price });
  render();
};

window.clearOrders = () => {
  window.orders = [];
  render();
};

const routes = {
  '/': home,
  '/products': products,
  '/cart': cart,
  '/admin': admin,
};

function render() {
  const page = routes[window.location.pathname] || notFound;
  document.querySelector('#app').innerHTML = `
    <nav>
      <b>🧁 KaiDao Bakery</b>
      <div>
        <a href="/" data-link>หน้าแรก</a>
        <a href="/products" data-link>ขนม</a>
        <a href="/cart" data-link>รายการสั่งซื้อ (${window.orders.length})</a>
        <a href="/admin" data-link>แอดมิน</a>
      </div>
    </nav>
    <div class="box">${page()}</div>
  `;
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (link) {
    e.preventDefault();
    history.pushState(null, '', link.getAttribute('href'));
    render();
  }
});

window.addEventListener('popstate', render);
render();
