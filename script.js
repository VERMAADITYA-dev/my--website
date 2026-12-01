// Simple JavaScript for LPU Hostel Delivery

const STORAGE_KEY = "lpu_orders";

function getOrders() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

// Booking form on book.html
const form = document.getElementById("deliveryForm");
if (form) {
  const sizeSelect = document.getElementById("packageSize");
  const chargeText = document.getElementById("chargeText");
  const errorBox = document.getElementById("formError");
  const successBox = document.getElementById("formSuccess");

  sizeSelect.addEventListener("change", function () {
    chargeText.innerHTML = "<strong>Total Charge: Rs. " + sizeSelect.value + "</strong>";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.style.display = "none";
    successBox.style.display = "none";

    const name = document.getElementById("studentName").value.trim();
    const mobile = document.getElementById("mobileNumber").value.trim();
    const hostelNo = document.getElementById("hostelNo").value.trim();
    const shopNo = document.getElementById("shopNo").value.trim();
    const charge = sizeSelect.value;
    const sizeName = charge === "10" ? "Small Box" : "Big Order";

    if (!name || !/^\d{10}$/.test(mobile) || !hostelNo || !shopNo) {
      errorBox.textContent = "Please fill Name, 10-digit Mobile Number, Hostel No., and Shop No.";
      errorBox.style.display = "block";
      return;
    }

    const orders = getOrders();
    const orderId = "LPU-" + (101 + orders.length);

    orders.push({
      id: orderId,
      name: name,
      mobile: mobile,
      hostelNo: hostelNo,
      shopNo: shopNo,
      size: sizeName,
      charge: charge
    });

    saveOrders(orders);
    form.reset();
    chargeText.innerHTML = "<strong>Total Charge: Rs. 10</strong>";

    successBox.innerHTML =
      "Order submitted! Your Order ID is <strong>" + orderId + "</strong>. " +
      "Charge: Rs. " + charge + ". <a href='track.html'>View My Orders</a>";
    successBox.style.display = "block";
  });
}

// Orders table on track.html
const ordersContainer = document.getElementById("ordersContainer");
if (ordersContainer) {
  const orders = getOrders();

  if (orders.length === 0) {
    ordersContainer.innerHTML = "<p>No orders yet. <a href='book.html'>Book a delivery</a>.</p>";
  } else {
    let html = "<table><tr><th>ID</th><th>Name</th><th>Mobile</th><th>Hostel No.</th><th>Shop No.</th><th>Charge</th></tr>";
    for (let i = orders.length - 1; i >= 0; i--) {
      const o = orders[i];
      html +=
        "<tr>" +
        "<td>" + escapeHtml(o.id) + "</td>" +
        "<td>" + escapeHtml(o.name) + "</td>" +
        "<td>" + escapeHtml(o.mobile) + "</td>" +
        "<td>" + escapeHtml(o.hostelNo) + "</td>" +
        "<td>" + escapeHtml(o.shopNo) + "</td>" +
        "<td>" + escapeHtml(o.size) + " (Rs. " + escapeHtml(o.charge) + ")</td>" +
        "</tr>";
    }
    html += "</table>";
    ordersContainer.innerHTML = html;
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
