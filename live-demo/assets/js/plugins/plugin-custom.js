"use strict";
document.addEventListener("DOMContentLoaded", function () {
  //initialize wow
  new WOW().init();

  // expert-slider-carousel
  let mobileScreensSlider = document.querySelectorAll(
    ".mobile-screens-carousel"
  );
  mobileScreensSlider &&
    mobileScreensSlider.forEach(function (mobileScreensSlider) {
      var swiper = new Swiper(mobileScreensSlider, {
        loop: true,
        slidesPerView: 3,

        navigation: {
          nextEl: document.querySelector(".ara-next"),
          prevEl: document.querySelector(".ara-prev"),
        },

        breakpoints: {
          0: {
            slidesPerView: 1.5,
            spaceBetween: 10,
          },
          300: {
            slidesPerView: 2,
            spaceBetween: 10,
          },

          700: {
            slidesPerView: 2.5,
            spaceBetween: 10,
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        },
      });
    });

  if (document.querySelector(".pages-3d-swiper")) {
    var swiper = new Swiper(".pages-3d-swiper", {
      effect: "coverflow",
      loop: true,
      centeredSlides: true,
      slidesPerView: "auto",
      breakpoints: {
        300: {
          slidesPerView: 2,
        },
        700: {
          slidesPerView: 3,
        },
        1000: {
          slidesPerView: 4,
        },
      },
      speed: 1000,
      autoplay: {
        delay: 3000,
      },
      coverflowEffect: {
        rotate: 0,
        stretch: 100,
        depth: 150,
        modifier: 0.8,
        slideShadows: false,
      },
      navigation: {
        nextEl: document.querySelector(".ara-next2"),
        prevEl: document.querySelector(".ara-prev2"),
      },
    });
  }
});
