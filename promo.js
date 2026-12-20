$(window).on('load', function () {
    $('body').addClass('loaded');
    initMobileMenu();
});

function initMobileMenu() {
    $('#menuButton').on('click', function (event) {
        event.preventDefault();
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
        $('.content_wrapper_header').toggleClass('active');
    });

    $('#menuContainer a').on('click', function () {
        $('#menuButton').removeClass('active');
        $('#menuContainer').removeClass('active');
        $('.content_wrapper_header').removeClass('active');
    });
}