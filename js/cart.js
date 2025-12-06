$(function () {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const $list = $("#cartList");

    function renderCart() {
        $list.empty();

        if (!cart.length) {
            $list.html("<p>Your cart is empty.</p>");
            resetSummary();
            return;
        }

        cart.forEach((item, i) => {
            const priceInt = parseInt(item.price, 10) || 0;

            const html = `
                <label class="cart-item" data-index="${i}">
                    <input type="radio" name="selectedItem" value="${i}" class="select-item">
                    <img src="${item.img}">
                    <div class="cart-info">
                        <h4>${item.name}</h4>
                        <p class="item-price">Rp ${priceInt.toLocaleString("id-ID")}</p>
                        <div class="qty-row">
                            <label>Qty</label>
                            <input type="number" class="item-qty" min="1" value="${item.qty}">
                            <button class="remove-item">Remove</button>
                        </div>
                    </div>
                </label>
            `;
            $list.append(html);
        });
    }

    function resetSummary() {
        $("#subtotal").text("Rp 0");
        $("#discount").text("-Rp 0");
        $("#total").text("Rp 0");
    }

    function computeSummary(index) {
        if (index === undefined || index === null) return resetSummary();

        const item = cart[index];
        if (!item) return resetSummary();

        const price = parseInt(item.price, 10) || 0;
        const qty = parseInt(item.qty, 10) || 1;

        const subtotal = price * qty;
        const discount = Math.floor(subtotal * 0.2);
        const delivery = 15000;
        const total = subtotal - discount + delivery;

        $("#subtotal").text("Rp " + subtotal.toLocaleString("id-ID"));
        $("#discount").text("-Rp " + discount.toLocaleString("id-ID"));
        $("#total").text("Rp " + total.toLocaleString("id-ID"));
    }

    renderCart();
    resetSummary();


    $list.on("change", ".select-item", function () {
        const index = parseInt($(this).val(), 10);
        computeSummary(index);
    });

    $list.on("change", ".item-qty", function () {
        const $label = $(this).closest(".cart-item");
        const idx = parseInt($label.data("index"), 10);
        const val = parseInt($(this).val(), 10) || 1;

        cart[idx].qty = val;
        localStorage.setItem("cart", JSON.stringify(cart));

        if ($label.find(".select-item").is(":checked")) computeSummary(idx);
    });

    $list.on("click", ".remove-item", function (e) {
        e.preventDefault();
        const idx = parseInt($(this).closest(".cart-item").data("index"), 10);

        cart.splice(idx, 1);
        localStorage.setItem("cart", JSON.stringify(cart));

        renderCart();
        resetSummary();
    });



    $("#openPayment").on("click", function () {
        const selected = $("input[name='selectedItem']:checked").val();

        if (selected === undefined) {
            alert("Select an item to checkout.");
            return;
        }

        $("#paymentModal")
            .css({
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            });
    });

    $("#closePayment").on("click", function () {
        $("#paymentModal").css("display", "none");
    });

    $(window).on("click", function (e) {
        if (e.target.id === "paymentModal") {
            $("#paymentModal").css("display", "none");
        }
    });



    $("#cardNumber").on("input", function () {
        this.value = this.value.replace(/[^\d]/g, "").slice(0, 19);
    });

    $("#cardName, #cardNumber, #expDate, #cvv").on("focus blur", function (e) {
        $(this).toggleClass("focused", e.type === "focus");
    });



    function isValidCardNumber(num) { return /^\d{13,19}$/.test(num); }
    function isValidExp(exp) {
        if (!/^\d{2}\/\d{2}$/.test(exp)) return false;

        const [m, y] = exp.split("/").map(Number);
        if (m < 1 || m > 12) return false;

        const now = new Date();
        const currentYear = now.getFullYear() % 100;
        const currentMonth = now.getMonth() + 1;

        if (y < currentYear) return false;
        if (y === currentYear && m < currentMonth) return false;

        return true;
    }
    function isValidCVV(cvv) { return /^\d{3,4}$/.test(cvv); }


    $("#paymentForm").on("submit", function (e) {
        e.preventDefault();

        const name = $("#cardName").val().trim();
        const num = $("#cardNumber").val().trim();
        const exp = $("#expDate").val().trim();
        const cvv = $("#cvv").val().trim();

        let valid = true;

        if (!name) { $("#cardNameErr").text("Name required"); valid = false; } else $("#cardNameErr").text("");
        if (!isValidCardNumber(num)) { $("#cardNumberErr").text("Invalid card number"); valid = false; } else $("#cardNumberErr").text("");
        if (!isValidExp(exp)) { $("#expErr").text("Invalid expiration (MM/YY)"); valid = false; } else $("#expErr").text("");
        if (!isValidCVV(cvv)) { $("#cvvErr").text("Invalid CVV"); valid = false; } else $("#cvvErr").text("");

        if (!valid) return;

        const selected = $("input[name='selectedItem']:checked").val();
        if (selected === undefined) {
            alert("Select an item to checkout.");
            return;
        }
        cart.splice(parseInt(selected, 10), 1);
        localStorage.setItem("cart", JSON.stringify(cart));

        $("#paymentModal").css("display", "none");

        alert("Payment successful!");

        renderCart();
        resetSummary();
    });

});
