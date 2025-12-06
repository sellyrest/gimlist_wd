$(function () {
  $(document).on("click", ".merch-grid .merch-card", function (e) {
    if ($(e.target).closest("#checkoutOverlay").length) return;

    const $card = $(this);
    const name = $card.data("name") || $card.find("h4").text().trim();
    const price = $card.data("price") || $card.find(".price").text().trim();
    const img = $card.data("img") || $card.find("img").attr("src");
    const variants = $card.data("variants");
    const category = $card.data("category");

    $("#detailName").text(name);
    $("#detailPrice").text(price);
    $("#detailImg").attr("src", img);
    $("#detailQty").val(1);

    const $sel = $("#detailVariant").empty();
    if (variants) {
      try {
        if (typeof variants === "string" && variants.trim().startsWith("[")) {
          JSON.parse(variants).forEach(v => $sel.append($("<option>").val(v).text(v)));
        } else {
          String(variants).split(",").map(s => s.trim()).filter(Boolean)
            .forEach(v => $sel.append($("<option>").val(v).text(v)));
        }
      } catch {
        $sel.html(`<option>${variants}</option>`);
      }
    } else {
      $sel.html("<option>Default Variant</option>");
    }

    // recommended items from same category
    const $recRow = $("#recommendedRow").empty();
    let found = false;
    $(".merch-grid .merch-card").each(function () {
      const $i = $(this);
      if ($i.data("category") === category && ($i.data("name") || $i.find("h4").text().trim()) !== name) {
        found = true;
        const recName = $i.data("name") || $i.find("h4").text().trim();
        const recPrice = $i.data("price") || $i.find(".price").text().trim();
        const recImg = $i.data("img") || $i.find("img").attr("src");
        const recCard = $(`
          <div class="merch-card rec-card" data-name="${recName}" data-price="${recPrice}" data-img="${recImg}" data-category="${category}">
            <img src="${recImg}" alt="${recName}">
            <h4>${recName}</h4>
            <p>Rp ${parseInt(recPrice).toLocaleString('id-ID')}</p>
          </div>
        `);
        $recRow.append(recCard);
      }
    });

    if (!found) $recRow.html('<div class="empty-recommend">No recommended items</div>');

    $("#checkoutOverlay").show();
  });

  $(document).on("click", "#recommendedRow .rec-card", function (e) {
    e.stopPropagation();
    const item = {
      name: $(this).data("name"),
      price: parseInt(String($(this).data("price")).replace(/\D/g,'')) || 0,
      img: $(this).data("img"),
      variant: "Default",
      qty: 1
    };
    if (window.addToCart) {
      window.addToCart(item);
      alert("Added recommended item to cart");
    }
  });
});
