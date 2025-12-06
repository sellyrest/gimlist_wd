$(document).ready(function () {

    $(".add-cart").on("click", function () {
        let item = {
            name: $(".detail-info h2").text(),
            price: $(".detail-price").text(),
            variant: $("select").val(),
            quantity: $("input[type='number']").val(),
            image: $(".detail-image img").attr("src")
        };

        localStorage.setItem("cart_item", JSON.stringify(item));

        alert("Item added to cart!");
        window.location.href = "/components/cart.html";
    });


    $("select").on("change", function () {
        $(".variant-preview").text("Selected: " + $(this).val());
    });

    $("#merchSearch").on("keyup", function () {
        let query = $(this).val().toLowerCase();

        $(".merch-card").each(function () {
            let name = $(this).find("h4").text().toLowerCase();

            if (name.includes(query)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    $(".merch-card").on("mouseover", function () {
        $(this).css({
            transform: "translateY(-10px)",
            boxShadow: "0 0 25px rgba(0,194,255,0.4)"
        });
    });

    $(".merch-card").on("mouseout", function () {
        $(this).css({
            transform: "translateY(0)",
            boxShadow: "none"
        });
    });


    $("input, select").on("focus", function () {
        $(this).css({
            borderColor: "#FF4F8B",
            boxShadow: "0 0 10px rgba(255,79,139,0.5)"
        });
    });

    $("input, select").on("blur", function () {
        $(this).css({
            borderColor: "#00C2FF",
            boxShadow: "none"
        });
    });


    $(".cart-item input[type='number']").on("change", function () {
        let qty = $(this).val();
        $(".cart-qty-preview").text("Qty: " + qty);
    });

});
