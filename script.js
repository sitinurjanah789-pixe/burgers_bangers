// Burgers Bangers - interaksi menu, cart, dan pemesanan
const rupiah = value => new Intl.NumberFormat("id-ID", {style:"currency", currency:"IDR", maximumFractionDigits:0}).format(value);
let products = [];
let cart = JSON.parse(localStorage.getItem("bb_cart") || "[]");
let orders = JSON.parse(localStorage.getItem("bb_orders") || "[]");
let activeCategory = "all";

document.addEventListener("DOMContentLoaded", () => {
  loadMenu();
  renderCart();
  renderOrders();
  document.getElementById("orderForm").addEventListener("submit", submitOrder);
  document.getElementById("searchInput").addEventListener("input", renderProducts);
  document.getElementById("menuToggle").addEventListener("click", toggleNavigation);
  document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", closeNavigation));
});

function loadMenu() {
  // AJAX jQuery mengambil data menu dari file JSON tanpa reload halaman.
  $.getJSON("menu.json")
    .done(data => {
      products = data;
      $("#loadStatus").text("Menu berhasil dimuat. Pilih favoritmu!");
      renderProducts();
    })
    .fail(() => $("#loadStatus").text("Menu gagal dimuat. Jalankan website melalui Live Server atau localhost."));
}

function renderProducts() {
  const keyword = $("#searchInput").val().trim().toLowerCase();
  const filtered = products.filter(item => {
    if (activeCategory !== "all" && item.category !== activeCategory) return false;
    if (keyword && !item.name.toLowerCase().includes(keyword) && !item.description.toLowerCase().includes(keyword)) return false;
    return true;
  });
  const grid = $("#productGrid");
  grid.empty();
  if (filtered.length === 0) {
    grid.append('<div class="no-results">Menu tidak ditemukan. Coba kata kunci lain.</div>');
    return;
  }
  // Loop menampilkan produk hasil filter ke halaman.
  for (const item of filtered) {
    const card = $(`
      <article class="product-card">
        <div class="product-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <span class="product-tag">${item.tag}</span>
        </div>
        <div class="product-info">
          <div class="product-top"><h3>${item.name}</h3><span class="product-price">${rupiah(item.price)}</span></div>
          <p>${item.description}</p>
          <div class="product-actions">
            <button class="add-btn" data-add="${item.id}">ADD TO CART +</button>
            <button class="detail-btn" data-detail="${item.id}">DETAIL</button>
          </div>
        </div>
      </article>`);
    grid.append(card);
  }
}

$("#categoryFilters").on("click", ".filter-btn", function() {
  $(".filter-btn").removeClass("active");
  $(this).addClass("active");
  activeCategory = $(this).data("category");
  renderProducts();
});

// Event delegation .on() tetap bekerja untuk tombol yang dibuat secara dinamis.
$("#productGrid").on("click", ".add-btn", function() {
  const id = Number($(this).data("add"));
  addToCart(id);
});
$("#productGrid").on("click", ".detail-btn", function() {
  showDetail(Number($(this).data("detail")));
});
$("#cartItems").on("click", ".qty-btn", function() {
  changeQuantity(Number($(this).data("id")), Number($(this).data("change")));
});
$("#cartItems").on("click", ".remove-btn", function() {
  removeFromCart(Number($(this).data("id")));
});
$("#orderHistory").on("click", ".delete-order", function() {
  deleteOrder(Number($(this).data("order")));
});

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({id:product.id, name:product.name, price:product.price, quantity:1});
  saveCart();
  renderCart();
  showToast(product.name + " ditambahkan ke keranjang.");
}

function changeQuantity(id, change) {
  const item = cart.find(row => row.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(row => row.id !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  showToast("Produk dihapus dari keranjang.");
}

function saveCart() {
  localStorage.setItem("bb_cart", JSON.stringify(cart));
}

function renderCart() {
  const container = $("#cartItems");
  container.empty();
  let count = 0, subtotal = 0;
  if (cart.length === 0) container.html('<div class="empty-cart">Keranjangmu masih kosong. Yuk, pilih burger favorit!</div>');
  cart.forEach(item => {
    count += item.quantity;
    subtotal += item.price * item.quantity;
    container.append(`
      <div class="cart-row">
        <div class="cart-product"><b>${item.name}</b><small>${rupiah(item.price)} / item</small>
          <div class="cart-controls">
            <button class="qty-btn" data-id="${item.id}" data-change="-1" aria-label="Kurangi">−</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" data-id="${item.id}" data-change="1" aria-label="Tambah">+</button>
            <button class="remove-btn" data-id="${item.id}" aria-label="Hapus ${item.name}">×</button>
          </div>
        </div>
        <div class="cart-line-price">${rupiah(item.price * item.quantity)}</div>
      </div>`);
  });
  $("#cartCount").text(count + (count === 1 ? " ITEM" : " ITEMS"));
  $("#cartSubtotal, #checkoutTotal").text(rupiah(subtotal));
}

function showDetail(id) {
  const item = products.find(product => product.id === id);
  if (!item) return;
  $(".detail-modal").remove();
  const modal = $(`
    <div class="detail-modal" role="dialog" aria-modal="true" aria-label="Detail ${item.name}">
      <div class="detail-box">
        <button class="modal-close" aria-label="Tutup">×</button>
        <img src="${item.image}" alt="${item.name}">
        <div class="detail-content">
          <div class="eyebrow">${item.category.toUpperCase()}</div>
          <h3>${item.name}</h3><p>${item.description}</p>
          <strong>${rupiah(item.price)}</strong><br>
          <button class="btn btn-primary modal-add" data-id="${item.id}" style="margin-top:20px">ADD TO CART +</button>
        </div>
      </div>
    </div>`);
  $("body").append(modal);
  modal.hide().fadeIn(180);
  modal.find(".modal-close").on("click", () => modal.fadeOut(150, () => modal.remove()));
  modal.on("click", e => { if (e.target === modal[0]) modal.fadeOut(150, () => modal.remove()); });
  modal.find(".modal-add").on("click", function() { addToCart(Number($(this).data("id"))); modal.remove(); });
  $(document).on("keydown.detailModal", e => {
    if (e.key === "Escape") { modal.remove(); $(document).off("keydown.detailModal"); }
  });
}

function submitOrder(event) {
  event.preventDefault();
  const message = $("#formMessage");
  message.removeClass("error success").text("");
  const name = $("#customerName").val().trim();
  const phone = $("#customerPhone").val().trim();
  const address = $("#customerAddress").val().trim();
  const method = $("#orderMethod").val();
  const payment = $("#paymentMethod").val();
  const phoneDigits = phone.replace(/\D/g, "");


  if (cart.length === 0) {
    return showFormMessage(
      "Keranjang masih kosong. Tambahkan menu terlebih dahulu.",
      "error"
    );
  }

  // Validasi nama
  if (!name || name.length < 3 || !/^[\p{L}\s.'-]+$/u.test(name)) {
    return showFormMessage(
      "Nama harus diisi minimal 3 karakter dan menggunakan huruf yang valid.",
      "error"
    );
  }

  // Validasi nomor WhatsApp
  if (
    !/^[0-9+\s()-]+$/.test(phone) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 13
  ) {
    return showFormMessage(
      "Nomor WhatsApp tidak valid. Masukkan 10–13 digit angka.",
      "error"
    );
  }

  // Validasi metode pesanan
  if (!["Delivery", "Pickup"].includes(method)) {
    return showFormMessage(
      "Silakan pilih metode pesanan.",
      "error"
    );
  }

  // Validasi metode pembayaran
  if (!["Cash", "Transfer Bank", "QRIS"].includes(payment)) {
    return showFormMessage(
      "Silakan pilih metode pembayaran.",
      "error"
    );
  }

  // Validasi alamat khusus Delivery
  if (method === "Delivery") {
    const cleanAddress = address.trim();

    if (
      cleanAddress.length < 10 ||
      !/[a-zA-Z]/.test(cleanAddress) ||
      !/[0-9]/.test(cleanAddress)
    ) {
      return showFormMessage(
        "Alamat harus jelas dan minimal mencantumkan nama jalan serta nomor rumah.",
        "error"
      );
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: Date.now(),
    customer: name,
    phone,
    address,
    method,
    payment,
    note: $("#orderNote").val().trim(),
    items: cart.map(item => ({...item})),
    total,
    date: new Date().toLocaleString("id-ID")
  };
  orders.unshift(order);
  localStorage.setItem("bb_orders", JSON.stringify(orders));
  cart = [];
  saveCart();
  renderCart();
  renderOrders();
  $("#orderForm")[0].reset();
  showFormMessage("Pesanan berhasil dibuat! Terima kasih sudah memilih Burgers Bangers.", "success");
  showToast("Order berhasil dibuat. Terima kasih!");
}

function showFormMessage(text, type) {
  $("#formMessage").removeClass("error success").addClass(type).text(text).hide().fadeIn(180);
}

function renderOrders() {
  const list = $("#orderHistory");
  list.empty();
  if (orders.length === 0) {
    list.html('<p class="history-empty">Belum ada pesanan.</p>');
    return;
  }
  orders.forEach(order => {
    const names = order.items.map(item => `${item.name} (${item.quantity}x)`).join(", ");
    list.append(`
      <article class="history-card">
        <div><b>Order #${String(order.id).slice(-6)} · ${order.customer}</b>
          <p>${order.date} · ${order.method} · ${names}</p>
        </div>
        <div><strong>${rupiah(order.total)}</strong><button class="delete-order" data-order="${order.id}">Hapus</button></div>
      </article>`);
  });
}

function deleteOrder(id) {
  orders = orders.filter(order => order.id !== id);
  localStorage.setItem("bb_orders", JSON.stringify(orders));
  renderOrders();
  showToast("Riwayat pesanan dihapus.");
}

function toggleNavigation() {
  const nav = document.getElementById("mainNav");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(isOpen));
}
function closeNavigation() {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}

let toastTimer;
function showToast(text) {
  const toast = $("#toast");
  toast.text(text).addClass("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.removeClass("show"), 2600);
}

// Efek jQuery: hover memberi feedback visual pada kartu menu.
$("#productGrid").on("mouseenter", ".product-card", function() {
  $(this).find(".product-tag").stop(true).fadeTo(150, 0.82);
}).on("mouseleave", ".product-card", function() {
  $(this).find(".product-tag").stop(true).fadeTo(150, 1);
});
