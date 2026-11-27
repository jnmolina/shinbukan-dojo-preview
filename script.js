// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });
}

// Schedule Filter Buttons
const filterButtons = document.querySelectorAll('#scheduleFilters .filter-btn');
const classItems = document.querySelectorAll('.class-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    classItems.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Modal helpers
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Contact form mailto handler
function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const program = document.getElementById('program').value;
  const message = document.getElementById('message').value.trim();
  const feedback = document.getElementById('formFeedback');

  const subject = encodeURIComponent(`Shinbukan Dojo Inquiry: ${program} (${name})`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProgram of Interest: ${program}\n\nMessage:\n${message}`
  );

  feedback.style.display = 'block';
  feedback.textContent = 'Opening your email client to send inquiry to shinbukandojoca@gmail.com...';
  window.location.href = `mailto:shinbukandojoca@gmail.com?subject=${subject}&body=${body}`;
}
