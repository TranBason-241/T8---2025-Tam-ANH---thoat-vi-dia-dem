$(document).ready(function () {
  let currentActiveFakeEle;
  let isPopupShow = false;
  let isFirstClick = false;
  let isPc = true;
  let device = "pc";

  if (window.innerWidth < 577) {
    isPc = false;
    device = "mobile";
  } else if (window.innerWidth > 576 && window.innerWidth < 1181) {
    // tablet
    isPc = false;
    device = "pc";
  }

  console.log(device);
  console.log(`logic ${isPc}`);
  dotList = document.querySelectorAll(`.${device} .dot`);
  fakeDivs = document.querySelectorAll(`.${device} .fake-div`);

  console.log(dotList);

  setTimeout(() => {
    fakeDivs.forEach((fakeEle) => {
      let prevElement = fakeEle.previousElementSibling;
      let nextElement = fakeEle.nextElementSibling;

      // fakeEle.addEventListener("mouseenter", function () {
      //   //mobile
      //   HoverDot(fakeEle);
      //   //Pc
      //   if (isPc) {
      //     setTimeout(() => {
      //       activeDot(fakeEle);
      //       openPopup(fakeEle);
      //     }, 300);
      //   }
      // });

      // fakeEle.addEventListener("mouseleave", function () {
      //   if (!currentActiveFakeEle) {
      //     console.log("ra k bam");
      //     HoverDot();
      //   } else {
      //     console.log("active");
      //     currentDot = document.querySelector(".dot.show-dot");
      //     if (currentDot) {
      //       currentDot.classList.remove("show-dot");
      //     }
      //   }
      //   if (isPc) {
      //     closePopup();
      //     activeDot();
      //   }
      // });

      if (!isPc) {
        //mobile
        fakeEle.addEventListener("click", function () {
          currentActiveFakeEle = fakeEle;
          activeDot(fakeEle);
          openPopup(fakeEle);
        });
      } else {
        fakeEle.addEventListener("mouseenter", function () {
          HoverDot(fakeEle);
          //Pc
          setTimeout(() => {
            activeDot(fakeEle);
            openPopup(fakeEle);
          }, 300);
        });

        fakeEle.addEventListener("mouseleave", function () {
          if (!currentActiveFakeEle) {
            HoverDot();
          } else {
            console.log("active");
            currentDot = document.querySelector(".dot.show-dot");
            if (currentDot) {
              currentDot.classList.remove("show-dot");
            }
          }
          closePopup();
          activeDot();
        });
      }
    });
  }, 500);

  // show dot
  //khong can
  HoverDot = (fakeDiv) => {
    if (fakeDiv) {
      targetDot = fakeDiv.previousElementSibling;
      //remove current show
      currentDot = document.querySelector(".dot.show-dot");
      if (currentDot) {
        currentDot.classList.remove("show-dot");
      }
      //hide all dot  & show target dot
      dotList.forEach((dot) => {
        if (targetDot !== dot) {
          dot.classList.add("hide");
        } else {
          dot.classList.add("show-dot");
        }
      });

      // document.querySelectorAll(".posi").forEach((element) => {
      //   element.style.display = "none";
      // });
    } else {
      currentDot = document.querySelector(".dot.show-dot");
      if (currentDot) {
        currentDot.classList.remove("show-dot");
      }
      //hide all dot  & show target dot
      dotList.forEach((dot) => {
        dot.classList.remove("hide");
      });

      // document.querySelectorAll(".posi").forEach((element) => {
      //   element.style.display = "block";
      // });
    }
  };

  activeDot = (fakeDiv) => {
    if (fakeDiv) {
      // remove current active dot
      currentActiveDot = document.querySelector(".dot.active");
      targetDot = fakeDiv.previousElementSibling;
      if (currentActiveDot) {
        currentActiveDot.classList.remove("active");
        currentActiveDot.classList.add("hide");
      }
      currentDot = document.querySelector(".dot.show-dot");
      if (currentDot) {
        currentDot.classList.remove("show-dot");
      }
      targetDot.classList.add("active");
    } else {
      currentDot = document.querySelector(".dot.active");
      if (currentDot) {
        currentDot.classList.remove("active");
        currentActiveFakeEle = null;
      }
    }
  };

  //Open popup
  popupContainer = document.querySelector(".popup-container");
  pointerContainer = document.querySelector(".pointer-container");
  openPopup = (fakeEle) => {
    if (!isPopupShow) {
      isPopupShow = true;

      if (isPc) {
        if (fakeEle.getAttribute("side")) {
          // add left
          popupContainer.classList.add("side-left");
        } else {
          // add right
          popupContainer.classList.remove("side-left");
        }

        setTimeout(() => {
          popupContainer.classList.add("show");
        }, 50);
        //Pc
      } else {
        //Mobile
        popupContainer.classList.add("show");
        popupContainer.classList.add("opa");
        setTimeout(() => {
          swiper.update();
        }, 100);
      }
    }
    setTimeout(
      () => {
        swiper.slideTo(fakeEle.getAttribute("slideIndex"));
      },
      isPc ? 0 : 200
    );

    if (!isPc) {
      setTimeout(() => {
        popupContainer.classList.remove("opa");
      }, 400);
    }

    // if (!isFirstClick) {
    //   setTimeout(() => {
    //     const element = document.querySelector(".popup-container");
    //     element.scrollIntoView({ behavior: "smooth" }); // smooth scrolling
    //   }, 100);
    //   isFirstClick = true;
    // }

    if (isPc) {
      pointerContainer.classList.add("hidden");
    }
  };

  closePopup = () => {
    popupContainer.classList.remove("show");
    isPopupShow = false;
    if (isPc) {
      pointerContainer.classList.remove("hidden");
    }
  };

  var swiper = new Swiper(".mySwiper", {
    effect: "fade",
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    speed: 100,
    allowTouchMove: false,
    simulateTouch: false, // tắt mô phỏng vuốt bằng chuột
    on: {
      slideChange: function () {
        // console.log(this.activeIndex);
        // active dot
        // getActiveFakeDiv = document.querySelector(`.fake-div.f-${this.activeIndex + 1}`);
        // console.log(getActiveFakeDiv);
        // HoverDot();
      },
    },
  });

  nextBtn = document.querySelector(".swiper-button-next");
  prevBtn = document.querySelector(".swiper-button-prev");

  nextBtn.addEventListener("click", () => {
    handleClickBtnSwiper();
  });
  prevBtn.addEventListener("click", () => {
    handleClickBtnSwiper();
  });
  handleClickBtnSwiper = () => {
    targetIndex = swiper.activeIndex + 1;
    // fake div
    currentActiveFakeEle = 3;
    activeDot(document.querySelector(`.${device} .fake-div.f-${targetIndex}`));
  };

  /// Btn Close

  document.querySelector(".btn-close").addEventListener("click", () => {
    closePopup();
    activeDot();
    HoverDot();
  });
});

// write function convert string to number

// write function change background when click on button has id = "haha"
