export function products() {
  return `
    <h1>เมนูขนม - KaiDao Bakery</h1>
    <div class="grid">
      <div class="card">
        <img src="/Fresh Milk Cake.jpg" alt="เค้กนมสด">
        <p><b>เค้กนมสด</b></p>
        <div class="price">95 บาท</div>
        <button onclick="addOrder('เค้กนมสด', 95)">สั่งซื้อ</button>
      </div>
      <div class="card">
        <img src="/Croissant.jpg" alt="ครัวซองต์">
        <p><b>ครัวซองต์</b></p>
        <div class="price">65 บาท</div>
        <button onclick="addOrder('ครัวซองต์', 65)">สั่งซื้อ</button>
      </div>
      <div class="card">
        <img src="/Chocolate Chip Cookies.jpg" alt="คุกกี้ช็อกโกแลตชิป">
        <p><b>คุกกี้ช็อกโกแลตชิป</b></p>
        <div class="price">35 บาท</div>
        <button onclick="addOrder('คุกกี้ช็อกโกแลตชิป', 35)">สั่งซื้อ</button>
      </div>
    </div>
  `;
}
