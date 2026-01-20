// Smooth Scroll
const homeButton = document.getElementById('homeBack');
homeButton.addEventListener('click', function (event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const menuLinks = document.querySelectorAll('.menu-link');
menuLinks.forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({ top: targetElement.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

// THEME SWITCHER
const themeButton = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.body.classList.remove('dark');
  themeButton.textContent = '🌙';
} else {
  document.body.classList.add('dark');
  themeButton.textContent = '☀️';
}

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    themeButton.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    themeButton.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});

// SCROLL-TO-TOP BUTTON
const scrollBtn = document.getElementById('scrollTopBtn');
const tennisBlock = document.getElementById('tennis');
const armBlock = document.getElementById('armwrestling');
const footer = document.querySelector('footer');

const BTN_BOTTOM = -60;
const FOOTER_OFFSET = -45;

window.addEventListener('scroll', () => {
  const scrollBottom = window.scrollY + window.innerHeight;
  const tennisTop = tennisBlock.offsetTop;
  const armTop = armBlock.offsetTop;

  if (scrollBottom >= tennisTop || scrollBottom >= armTop) {
    scrollBtn.style.opacity = '1';
    scrollBtn.style.visibility = 'visible';
  } else {
    scrollBtn.style.opacity = '0';
    scrollBtn.style.visibility = 'hidden';
  }

  pushButtonFromFooter();
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function pushButtonFromFooter() {
  const footerRect = footer.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const btnHeight = scrollBtn.offsetHeight;

  const overlap =
    windowHeight - footerRect.top - btnHeight - FOOTER_OFFSET;

  if (overlap > 0) {
    scrollBtn.style.transform = `translateY(-${overlap}px)`;
  } else {
    scrollBtn.style.transform = 'translateY(0)';
  }
}

// model windows for news
const modal = document.getElementById("newsModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeBtn = document.querySelector(".close");


document.querySelectorAll(".news-card").forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img").src;
    const title = card.querySelector(".news-overlay h3").textContent;
    const textElem = card.querySelector("p");
    const text = textElem ? textElem.textContent : '';

    modalImg.src = img;
    modalTitle.textContent = title;
    modalText.textContent = text;

    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
