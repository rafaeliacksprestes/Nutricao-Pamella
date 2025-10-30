// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-times");
});

document.addEventListener("click", (e) => {
  if(!navMenu.contains(e.target) && !menuToggle.contains(e.target)){
    navMenu.classList.remove("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-times");
  }
});

// NAVBAR SCROLL EFFECT
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.style.background = window.scrollY > 60 ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)";
});

// FADE-IN ANIMATION
const observers = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => { if(entry.isIntersecting) entry.target.classList.add("visible"); }),
  { threshold: 0.1 }
);
observers.forEach((el)=>observer.observe(el));

// SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e){
    e.preventDefault();
    const target=document.querySelector(this.getAttribute("href"));
    const navbarHeight = navbar.offsetHeight;
    if(target){
      window.scrollTo({ top:target.offsetTop - navbarHeight, behavior:"smooth" });
      navMenu.classList.remove("active");
      const icon = menuToggle.querySelector("i");
      icon.classList.add("fa-bars");
      icon.classList.remove("fa-times");
    }
  });
});

// CARROSSEL DE DEPOIMENTOS
let testimonials = document.querySelectorAll(".testimonial");
let currentIndex = 0;
let testimonialInterval;

function showNextTestimonial() {
  testimonials[currentIndex].classList.remove("active");
  currentIndex = (currentIndex + 1) % testimonials.length;
  testimonials[currentIndex].classList.add("active");
}

function startCarousel() { testimonialInterval = setInterval(showNextTestimonial, 5000); }
function stopCarousel() { clearInterval(testimonialInterval); }

testimonials.forEach(test => {
  test.addEventListener("mouseenter", stopCarousel);
  test.addEventListener("mouseleave", startCarousel);
});

startCarousel();
