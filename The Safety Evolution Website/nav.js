/**
 * The Safety Evolution - Navigation Module
 * Handles active state and mobile menu toggle
 */

(function() {
  'use strict';

  // Initialize on page load
  document.addEventListener('DOMContentLoaded', function() {
    setActiveNavLink();
  });

  // Set active nav link based on current URL
  function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('#menu-main a');

    navLinks.forEach(function(link) {
      const href = link.getAttribute('href');
      const linkPath = new URL(href, window.location.origin).pathname;
      const parentLi = link.closest('li');

      if (parentLi) {
        parentLi.classList.remove('current');
      }

      if (currentPath === linkPath || (currentPath.endsWith('/') && linkPath === '/')) {
        if (parentLi) {
          parentLi.classList.add('current');
        }
      }
    });
  }

  // Expose global toggle function
  window.toggleMobileNav = function() {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
      mobileNav.classList.toggle('open');
    }
  };

  // Close menu when link is clicked
  const mobileLinks = document.querySelectorAll('#mobileNav a');
  mobileLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      const mobileNav = document.getElementById('mobileNav');
      if (mobileNav) {
        mobileNav.classList.remove('open');
      }
      setTimeout(setActiveNavLink, 50);
    });
  });

})();