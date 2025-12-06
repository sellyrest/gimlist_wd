$(function () {
  window.addToCart = function (item) {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const idx = cart.findIndex(ci => ci.name === item.name && ci.variant === item.variant);
    if (idx >= 0) {
      cart[idx].qty = (parseInt(cart[idx].qty,10) || 1) + (parseInt(item.qty,10) || 1);
    } else {
      cart.push(item);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  };


  $(document).on("submit", "#purchaseForm", function (e) {
    e.preventDefault();
    const name = $("#detailName").text().trim();
    const price = parseInt(String($("#detailPrice").text()).replace(/\D/g,'')) || 0;
    const img = $("#detailImg").attr("src");
    const variant = $("#detailVariant").val();
    const qty = parseInt($("#detailQty").val(), 10) || 1;

    let valid = true;
    if (!variant) {
      $("#variantErr").text("Please select a variant.");
      valid = false;
    } else $("#variantErr").text("");

    if (qty < 1) {
      $("#qtyErr").text("Quantity must be at least 1.");
      valid = false;
    } else $("#qtyErr").text("");

    if (!valid) return;

    const item = { name, price, img, variant, qty };
    window.addToCart(item);
    $("#checkoutOverlay").hide();
    alert("Item added to cart");
  });

  $(document).on("click", ".close-popup", function () {
    $("#checkoutOverlay").hide();
  });

  $(document).on("click", "#checkoutOverlay", function (e) {
    if (e.target.id === "checkoutOverlay") $("#checkoutOverlay").hide();
  });
});
