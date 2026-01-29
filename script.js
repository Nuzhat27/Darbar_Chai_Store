document.querySelector("button").addEventListener("click", () => {
  alert("Thank you for joining the royal waitlist ✨");
});
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      section.classList.add("active");
    }
  });
});


function viewProduct(product) {
  window.location.href = `product.html?id=${product}`;
}

function addToCart() {
  alert("Added to cart 🛒");
}

function addToWishlist() {
  alert("Added to wishlist ❤");
}

  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("active");
    });
  });
  /* ===============================
   NAVBAR DROPDOWNS
================================ */
document.querySelectorAll(".dropdown").forEach(dropdown => {
  dropdown.addEventListener("mouseenter", () => {
    dropdown.querySelector(".dropdown-menu").style.display = "block";
  });

  dropdown.addEventListener("mouseleave", () => {
    dropdown.querySelector(".dropdown-menu").style.display = "none";
  });
});


/* ===============================
   CART & WISHLIST (BASIC DEMO)
================================ */
function addToCart() {
  alert("🛒 Added to cart!");
}

function addToWishlist() {
  alert("❤️ Added to wishlist!");
}

function viewProduct(product) {
  alert(`Viewing details for ${product.toUpperCase()} chai`);
}


/* ===============================
   FAQ ACCORDION
================================ */
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector(".faq-answer");
    const icon = button.querySelector("span");

    const isOpen = answer.style.maxHeight;

    // Close all
    document.querySelectorAll(".faq-answer").forEach(a => {
      a.style.maxHeight = null;
    });
    document.querySelectorAll(".faq-question span").forEach(i => {
      i.textContent = "+";
    });

    // Open selected
    if (!isOpen) {
      answer.style.maxHeight = answer.scrollHeight + "px";
      icon.textContent = "−";
    }
  });
});


/* ===============================
   SCROLL REVEAL ANIMATION
================================ */
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run on load


/* ===============================
   EMAIL SIGNUP FORM
================================ */
const signupForm = document.querySelector(".royal-signup");

if (signupForm) {
  signupForm.addEventListener("submit", e => {
    e.preventDefault();

    const emailInput = signupForm.querySelector("input");
    const email = emailInput.value.trim();

    if (email === "") {
      alert("Please enter a valid email address.");
      return;
    }

    alert("🎉 Thank you! You’ll be notified at launch.");
    emailInput.value = "";
  });
}


