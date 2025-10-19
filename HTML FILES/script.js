// Typing effect
const text = ["Frontend Developer", "Web Designer", "UI/UX Enthusiast", "Technician"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  currentText = text[index];
  document.getElementById("typing").textContent = currentText.substring(0, charIndex);

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    } else {
      isDeleting = false;
      index = (index + 1) % text.length;
      setTimeout(typeEffect, 500);
    }
  }
}
// Smooth scroll for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60, // Adjust for fixed header height
        behavior: "smooth"
      });
    }
  });
});

particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    color: { value: "#00abf0" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#00abf0",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 3
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" }
    }
  },
  retina_detect: true
});

document.getElementById("contact-form").addEventListener("submit", async function(e) {
  const form = e.target;
  const result = document.getElementById("result");

  // Detect local environment
  const isLocal = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  if (isLocal) {
    e.preventDefault(); // Stop redirect locally for testing

    const formData = new FormData(form);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        result.textContent = "✅ Message Sent Successfully!";
        result.classList.add("show");

        form.reset(); // Clear input fields
        form.querySelectorAll("input, textarea").forEach(el => {
          el.placeholder = el.getAttribute("placeholder"); // Restore placeholders
        });

        // Fade out message after 5 seconds
        setTimeout(() => {
          result.classList.remove("show");
          result.textContent = "";
        }, 3000);
      } else {
        result.textContent = "❌ Something went wrong. Please try again.";
        result.classList.add("show");
      }
    } catch (error) {
      result.textContent = "⚠️ Network error. Please try again.";
      result.classList.add("show");
    }
  }
  // On live site → Web3Forms handles redirect to the green success page
});
typeEffect();

// Dark Mode Toggle 
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Load saved theme preference
if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-mode');
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');

  if (body.classList.contains('light-mode')) {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'light');
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'dark');
  }
});