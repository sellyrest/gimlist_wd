$(function () {
    function filterProducts() {
      const search = $('#merchSearch').val().toLowerCase();
      const selected = $('.cat-btn.active').data('category') || 'all';
  
      $('.merch-card').each(function () {
        const $c = $(this);
        const name = $c.find('h4').text().toLowerCase();
        const category = $c.data('category');
        const show = (selected === 'all' || selected === category) && name.includes(search);
        $c.toggle(show);
      });
    }
  
    $('.cat-btn').on('click', function () {
      $('.cat-btn').removeClass('active');
      $(this).addClass('active');
      filterProducts();
    });
  
    $('#merchSearch').on('input', filterProducts);
  
    $(document).on('mouseover', '.merch-card', function () {
      $(this).css({ transform: "translateY(-8px)", boxShadow: "0 8px 25px rgba(0,0,0,0.08)" });
    }).on('mouseout', '.merch-card', function () {
      $(this).css({ transform: "", boxShadow: "" });
    });
  });
  