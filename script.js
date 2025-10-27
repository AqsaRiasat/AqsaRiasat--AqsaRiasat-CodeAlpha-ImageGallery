const cards = document.querySelectorAll('.card');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const filterBtns = document.querySelectorAll('.buttons button');

let currentIndex = 0;

// Open Lightbox
cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        currentIndex = index;
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
    });
});

// Close Lightbox
closeBtn.addEventListener('click', () => { lightbox.style.display = 'none'; });

// Next & Prev
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    lightboxImg.src = cards[currentIndex].querySelector('img').src;
});
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    lightboxImg.src = cards[currentIndex].querySelector('img').src;
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        cards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
