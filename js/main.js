// gnb
$(".gnb > li").mouseenter(function () {
  $(this).find(".depth2").stop().fadeIn();
});

$(".gnb > li").mouseleave(function () {
  $(this).find(".depth2").stop().fadeOut();
});

// mgnb_wrap
$(".btn_ham").click(function () {
  $(".dim").fadeIn();
  $(".mgnb_wrap").animate({
    "right": "0"
  });
});
$(".mgnb_close").click(function () {
  $(".dim").fadeOut();
  $(".mgnb_wrap").animate({
    "right": "-100%"
  });
});

$(".mgnb > li").click(function () {
  $(this).find(".mdepth2").slideToggle();
  $(this).siblings().find(".mdepth2").slideUp();
});

// 검색영역
$(".btn_search").click(function () {
  $(".search").fadeIn();
});

$(".search_close").click(function () {
  $(".search").fadeOut();
});

// visual 슬라이드
const visual_list = new Swiper(".visual_list", {
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  pagination: {
    el: '.swiper-pagination',
    type: "fraction",
  },

  loop: true,

  effect: "fade",
  fadeEffect: {
  },
});

// about 슬라이드
const about_txt_list = new Swiper(".about_txt_list", {
  effect: "fade",
  fadeEffect: {
    crossFade: true
  },

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
});

const about_img_list = new Swiper(".about_img_list", {
  pagination: {
    el: '.swiper-pagination',
    type: "bullets",
  },
});

// about 관련 슬라이드 2개 연결
about_txt_list.controller.control = about_img_list;
about_img_list.controller.control = about_txt_list;

// prd 슬라이드
const prd_list = new Swiper(".prd_list", {
  slidesPerView: 3,
  centeredSlides: true,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    700: {
      slidesPerView: 2,
    },
    1100: {
      slidesPerView: 3,
    },
  },
});

// 아코디언 효과
$(".collect ul li").click(function () {
  $(this).addClass("active").siblings().removeClass("active");
  //$(this).siblings().removeClass("active");
});