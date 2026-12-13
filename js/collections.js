
'use strict';

const previewDialog = document.querySelector('#preview-dialog');
const previewImage = document.querySelector('#preview-image');
const secondImage = document.querySelector('#preview-second');
const pdfFrame = document.querySelector('#preview-pdf');
const pdfLink = document.querySelector('#pdf-link');
const repositoryDetails = document.querySelector('#repository-details');
const bookSpread = previewDialog.querySelector('.book-spread');

let previewOpener = null;

// Preview images, books, PDFs and project details.
function openPreview(button, opener = button) {
    previewOpener = opener;

    const {
        title,
        image,
        pdf,
        second,
        repository
    } = button.dataset;

    const isRepository = Boolean(repository && repositoryDetails);

    if (repositoryDetails) {
        repositoryDetails.hidden = !isRepository;
    }

    bookSpread.hidden = isRepository;

    previewDialog.classList.toggle('is-repository', isRepository);
    previewDialog.classList.toggle('is-book', Boolean(second));
    previewDialog.classList.toggle('is-pdf', Boolean(pdf));

    document.querySelector('#preview-title').textContent = title;

    previewImage.src = image;
    previewImage.alt = title;

    secondImage.hidden = !second;

    if (second) {
        secondImage.src = second;
        secondImage.alt = `${title} — continuation`;
    } else {
        secondImage.removeAttribute('src');
    }

    pdfFrame.hidden = !pdf;
    pdfLink.hidden = !pdf;

    if (pdf) {
        pdfFrame.src = pdf;
        pdfLink.href = pdf;
    }

    previewDialog.showModal();
}

// Reveal the card before opening its preview.
for (const item of document.querySelectorAll('.work-item')) {

    const card = item.querySelector('.flip');
    const button = item.querySelector('.preview');

    card.addEventListener('click', () => {

        if (card.classList.contains('revealed')) {
            openPreview(button, card);
            return;
        }

        card.classList.add('revealed');
        card.setAttribute('aria-pressed', 'true');

        card.setAttribute(
            'aria-label',
            `Open ${button.dataset.title}`
        );

    });

    button.addEventListener('click', () => {
        openPreview(button);
    });

}

// Close the preview.
previewDialog.querySelector('.close').addEventListener('click', () => {
    previewDialog.close();
});

previewDialog.addEventListener('click', event => {

    if (event.target === previewDialog) {
        previewDialog.close();
    }

});

previewDialog.addEventListener('close', () => {
    pdfFrame.removeAttribute('src');
    previewOpener?.focus();
});

// Horizontal gallery.
const gallery = document.querySelector('.gallery');
const previous = document.querySelector('.gallery-prev');
const next = document.querySelector('.gallery-next');
const progress = document.querySelector('.gallery-progress');
const status = document.querySelector('.gallery-status output');

const cards = [...gallery.querySelectorAll('.work-item')];

// Update the card counter and scroll progress.
function updateGallery() {

    const maxScroll = gallery.scrollWidth - gallery.clientWidth;

    previous.disabled = gallery.scrollLeft <= 2;
    next.disabled = gallery.scrollLeft >= maxScroll - 2;

    progress.style.setProperty(
        '--progress',
        maxScroll > 0
            ? Math.min(1, gallery.scrollLeft / maxScroll)
            : 1
    );

    const viewport = gallery.getBoundingClientRect();

    const visible = cards
        .map((card, index) => ({ card, index }))
        .filter(({ card }) => {

            const bounds = card.getBoundingClientRect();

            return (
                bounds.right > viewport.left + 5 &&
                bounds.left < viewport.right - 5
            );

        });

    if (visible.length) {

        const first = visible[0].index + 1;
        const last = visible.at(-1).index + 1;

        status.textContent =
            `${first}–${last} OF ${cards.length} CARDS`;

    }

}

// Move one card at a time.
function moveGallery(direction) {

    const step =
        cards[0].offsetWidth +
        parseFloat(getComputedStyle(gallery).gap);

    gallery.scrollBy({
        left: direction * step,
        behavior: reduceMotion ? 'instant' : 'smooth'
    });

}

previous.addEventListener('click', () => {
    moveGallery(-1);
});

next.addEventListener('click', () => {
    moveGallery(1);
});

gallery.addEventListener('scroll', updateGallery, {
    passive: true
});

window.addEventListener('resize', updateGallery);

// Convert vertical mouse wheel movement into horizontal scrolling.
gallery.addEventListener('wheel', event => {

    if (
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        gallery.scrollWidth <= gallery.clientWidth
    ) {
        return;
    }

    event.preventDefault();

    const multiplier =
        event.deltaMode === 1 ? 16 :
        event.deltaMode === 2 ? gallery.clientWidth : 1;

    gallery.scrollLeft += event.deltaY * multiplier;

}, {
    passive: false
});

updateGallery();
