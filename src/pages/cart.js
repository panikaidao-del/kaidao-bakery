export function cart() {
    const orders = window.orders || [];
    if (orders.length === 0) {
      return `
        <h1>รายการสั่งซื้อ</h1>
        <p>ยังไม่มีรายการสั่งซื้อ</p>
        <a href="/products" data-link><button>ไปเลือกขนม</button></a>
      `;
    }
  
    let total = 0;
    const list = orders
      .map((item) => {
        total += item.price;
        return `<li>${item.name} — <b>${item.price} บาท</b></li>`;
      })
      .join('');
  
    return `
      <h1>รายการสั่งซื้อ</h1>
      <ul>${list}</ul>
      <p class="price">รวมทั้งหมด: ${total} บาท</p>
      <button onclick="clearOrders()">ล้างรายการสั่งซื้อ</button>
    `;
  }
  