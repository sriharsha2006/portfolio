(function(){
  emailjs.init("llsnFNRdvYG9bfbrJ");
})();


// Fade-in animation on scroll
const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});
// Initialize EmailJS
(function () {
  emailjs.init("llsnFNRdvYG9bfbrJ"); 
})();

// Contact form handler
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const status = document.getElementById("form-status");
  status.textContent = "Sending...";
  status.className = "";

  // 1️⃣ Send message to YOU
  emailjs.sendForm(
    "service_cj80icp",        // 🔴 SERVICE ID
    "template_8ysoo6f",    // 🔴 TEMPLATE ID (Contact Us)
    this
  ).then(() => {

    // 2️⃣ Auto-reply to USER
    return emailjs.sendForm(
      "service_cj80icp",      // 🔴 SAME SERVICE ID
      "template_elkfbg5",// 🔴 TEMPLATE ID (Auto Reply)
      this
    );

  }).then(() => {
    status.textContent = "Message sent successfully!";
    status.classList.add("success");
    this.reset();

  }).catch((error) => {
    console.error("EmailJS Error:", error);
    status.textContent = "Failed to send message. Check console.";
    status.classList.add("error");
  });
});

