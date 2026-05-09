"use client";

import { useEffect } from "react";

export default function TourlyInteractions() {
  useEffect(() => {
    const overlay = document.querySelector("[data-overlay]");
    const navOpenBtn = document.querySelector("[data-nav-open-btn]");
    const navbar = document.querySelector("[data-navbar]");
    const navCloseBtn = document.querySelector("[data-nav-close-btn]");
    const navLinks = document.querySelectorAll("[data-nav-link]");
    const header = document.querySelector("[data-header]");
    const goTopBtn = document.querySelector("[data-go-top]");

    const toggleNav = () => {
      navbar?.classList.toggle("active");
      overlay?.classList.toggle("active");
    };

    const navToggleElements = [navOpenBtn, navCloseBtn, overlay, ...navLinks].filter(Boolean);
    navToggleElements.forEach((element) => element.addEventListener("click", toggleNav));

    const handleScroll = () => {
      const shouldPinHeader = window.scrollY >= 200;
      header?.classList.toggle("active", shouldPinHeader);
      goTopBtn?.classList.toggle("active", shouldPinHeader);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      navToggleElements.forEach((element) => element.removeEventListener("click", toggleNav));
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
}
