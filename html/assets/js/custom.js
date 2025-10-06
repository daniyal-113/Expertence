/**
 * @fileoverview Main JavaScript functionality for Grubfurn
 * @version 1.0.0
 * @author Hammad Bukhari
 * @language en
 * @description Handles all interactive features including cart, navigation, 
 *             sliders, forms, and animations for the Grubfurn furniture website
 */


// ===== 1. Header Section =====
// left-sidebar
function open_aside() {
    "use strict";
    const sidepanel = document.getElementById("mySidenav");
    if (sidepanel) {
        sidepanel.style.left = "0";
    } else {
        console.error("Error: Side panel element not found!");
    }
}
function close_aside() {
    "use strict";
    const sidepanel = document.getElementById("mySidenav");
    if (sidepanel) {
        sidepanel.style.left = "-355px";
    } else {
        console.error("Error: Side panel element not found!");
    }
}
let slid = document.getElementById("slid-btn");
if (slid !== null) {
    slid.onclick = () => {
        let dropdwon = document.getElementById("slid-drop");
        dropdwon.classList.toggle("aside-dropdwon");
    }
}
// End of left-sidebar 
// DropDown menu slide section
const dropdowns = document.querySelectorAll('.navbar .dropdown');
dropdowns.forEach(dropdown => {
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
    dropdownMenu.style.maxHeight = '0';
    dropdown.addEventListener('mouseenter', () => {
        dropdownMenu.style.maxHeight = `${dropdownMenu.scrollHeight}px`;
        dropdownMenu.style.visibility = 'visible';
    });
    dropdown.addEventListener('mouseleave', () => {
        dropdownMenu.style.visibility = 'hidden';
        dropdownMenu.style.maxHeight = '0';
    });
});
// End of 1.0. Header Section
// start of 1.1. Hero Section
const counters = document.querySelectorAll('.stats-number');

counters.forEach(counter => {
  let count = 0;
  const target = parseInt(counter.getAttribute('data-count'));

  const updateCounter = () => {
    if (count < target) {
      count++;
      counter.innerText = count;
      setTimeout(updateCounter, 50);
    } else {
      counter.innerText = count + "K";
    }
  };

  updateCounter();
});
// End of 1.1. Hero Section


// 1.5 project slider      
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    navigation: {
      nextEl: ".swiper-next",
      prevEl: ".swiper-prev",
    },
  });
// Reviews slider =======
  const mySwiper2 = new Swiper(".mySwiper2", {
    loop: true,
    navigation: {
      nextEl: ".swiper2-next",
      prevEl: ".swiper2-prev",
    },
  });