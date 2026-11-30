document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkoutForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const items = getCartDetails();
    if (!items.length) {
      alert("Giỏ hàng đang trống.");
      location.href = "shop.html";
      return;
    }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const total = items.reduce((sum,item) => sum + item.subtotal, 0);
    const order = {
      id: "LIB" + Date.now().toString().slice(-8),
      createdAt: new Date().toISOString(),
      customer: {
        fullName: data.get("fullName").trim(),
        phone: data.get("phone").trim(),
        email: data.get("email").trim(),
        address: data.get("address").trim(),
        note: data.get("note").trim()
      },
      payment: data.get("payment"),
      items,
      total
    };
    // Demo: thông tin đơn chỉ được giữ tạm trong sessionStorage của trình duyệt.
    sessionStorage.setItem("libLastOrder", JSON.stringify(order));
    localStorage.removeItem(CART_KEY);
    location.href = "success.html";
  });
});