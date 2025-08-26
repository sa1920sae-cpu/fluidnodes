// ===== Mobile Navigation Toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('nav ul');

navToggle.onclick = function() {
  navLinks.classList.toggle('open');
};

// Smooth scrolling and active link highlight
const navItems = document.querySelectorAll('nav ul li a');
window.addEventListener('scroll', () => {
  let fromTop = window.scrollY;
  navItems.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) {
      if (
        section.offsetTop <= fromTop + 70 &&
        section.offsetTop + section.offsetHeight > fromTop + 70
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
});
navItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== Order Modal =====
function order(plan) {
  showOrderModal(plan);
}
function showOrderModal(plan) {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal">
      <h2>Order: ${plan} Plan</h2>
      <p>Thank you for choosing the ${plan} plan! Our team will contact you with setup instructions.</p>
      <button id="closeModal">Close</button>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById('closeModal').onclick = () => modal.remove();
}

// ===== Contact Form Feedback =====
document.getElementById('contactForm').onsubmit = function(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  msg.textContent = '✅ Thank you! We will get back to you soon.';
  msg.style.color = '#38bdf8';
  this.reset();
  setTimeout(() => { msg.textContent = ''; }, 4000);
};

// ===== FAQ Toggle with Animation =====
function toggleFAQ(header) {
  const item = header.parentElement;
  const answer = item.querySelector('p');
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('p').style.maxHeight = null;
    i.querySelector('h3').innerHTML = i.querySelector('h3').textContent.replace('▼', '▶');
  });
  // Open if not already
  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + "px";
    header.innerHTML = header.textContent.replace('▶', '▼');
  }
}

// Hide all FAQ answers by default and add icons
window.onload = function() {
  document.querySelectorAll('.faq-item p').forEach(p => {
    p.style.maxHeight = null;
    p.style.overflow = 'hidden';
    p.style.transition = 'max-height 0.3s ease';
  });
  document.querySelectorAll('.faq-item h3').forEach(h3 => {
    if (!h3.textContent.includes('▶')) {
      h3.textContent = '▶ ' + h3.textContent;
    }
  });
};