
/* gnb */
$(".gnb > li").mouseenter(function () {
    $(this).find(".depth2").stop().fadeIn();
});
$(".gnb > li").mouseleave(function () {
    $(this).find(".depth2").stop().fadeOut();
});

/* mgnb */
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({
        "right": "0"
    })
})
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({
        "right": "-80%"
    })
})



/* 검색영역 */
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});





/* visual */
const visual_list = new Swiper(".visual_list", {
    loop: true,
    effect: "fade",

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
    },



    /* about */

});

const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",
    fadeEffect: {
        crossFade: true
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }
});
const about_img_list = new Swiper(".about_img_list", {
    pagination: {
        el: ".swiper-pagination",
        type: "bullets",
    },
});


/* prd */

const prd_list = new Swiper(".prd_list", {
    slidesPerView: 1,
    breakpoints: {
        1200: { slidesPerView: 3, },
        650: { slidesPerView: 2, },
    },
    centeredSlides: true,
    loop: true,

    navigation: {
        nextEl: ".prd-next",
        prevEl: ".prd-prev",
    },
})

/* collect */
$(".collect ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
});

about_txt_list.controller.control = about_img_list;
about_img_list.controller.control = about_txt_list;
