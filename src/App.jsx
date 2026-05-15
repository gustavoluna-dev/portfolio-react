import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Resume from './components/Resume';
import Projects from './components/Projects';
import NextSteps from './components/NextSteps';
import Footer from './components/Footer';

function App() {
  // Simple useEffect to add the scroll event listener as it was in scripts.js
  useEffect(() => {
    const navbarShrink = function () {
      const navbarCollapsible = document.body.querySelector('#mainNav');
      if (!navbarCollapsible) {
        return;
      }
      if (window.scrollY === 0) {
        navbarCollapsible.classList.remove('navbar-shrink');
      } else {
        navbarCollapsible.classList.add('navbar-shrink');
      }
    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
      document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
      responsiveNavItem.addEventListener('click', () => {
        if (window.getComputedStyle(navbarToggler).display !== 'none') {
          navbarToggler.click();
        }
      });
      return responsiveNavItem;
    });

    return () => {
      document.removeEventListener('scroll', navbarShrink);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Header />
      <Resume />
      <Projects />
      <NextSteps />
      <Footer />
    </>
  );
}

export default App;
