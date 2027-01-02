const SCROLL_VIEW = 12;
const GALLERY_URL = 'https://galery.bruno-b4f.workers.dev/gallery.json';

const galleryFilters = document.querySelector('#galleryFilters');
const galleryFrame = document.querySelector('#galleryFrame');
const filtersPrev = document.querySelector('#filtersPrev');
const filtersNext = document.querySelector('#filtersNext');
const galleryLoadMoreButton = document.querySelector('#galleryLoadMore');
const smallScreen = matchMedia('(max-width: 700px)');
const loadingContainer = document.getElementById('loadingContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const loadingText = document.getElementById('loadingText');

let photos = [], list = [], columns = [], visible = 0;

function createColums() {
    const amount = smallScreen.matches ? 2 : 3;

    columns = Array.from({ length: amount }, () => {
        const element = document.createElement('div');
        element.className = 'columns';

        return {
            element,
            height: 0
        };
    });

    galleryFrame.replaceChildren(...columns.map(c => c.element));
}

function addPhoto(photo) {
    const col = columns.reduce((a, b) => (b.height < a.height ? b : a));
    const image = new Image(photo.w, photo.h);
    image.loading = 'lazy';
    image.alt = `Fotografía de ${photo.category}`;
    image.src = photo.src;

    col.element.append(image);
    col.height += photo.h / photo.w;
}

function loadMorePhotos() {
    const scrollMax = list.slice(visible, visible + SCROLL_VIEW);
    scrollMax.forEach(addPhoto);

    visible += scrollMax.length;
    galleryLoadMoreButton.hidden = visible >= list.length;
}

//#region Filter arrows

function updateArrows() {
    const maxScroll = galleryFilters.scrollWidth - galleryFilters.clientWidth;

    filtersPrev.hidden = galleryFilters.scrollLeft <= 1;
    filtersNext.hidden = galleryFilters.scrollLeft >= maxScroll - 1;
}

function moveFilters(direction) {
    galleryFilters.scrollBy({ left: direction * galleryFilters.clientWidth * 0.7, behavior: 'smooth' });
}

function centerFilter(button) {
    const left = button.offsetLeft - (galleryFilters.clientWidth - button.offsetWidth) / 2;
    galleryFilters.scrollTo({ left, behavior: 'smooth' });
}

//#endregion

function filterCategory(category) {
    list = category === 'todo' ? photos : photos.filter(f => f.category === category);
    visible = 0;

    createColums();
    loadMorePhotos();

    for (const b of galleryFilters.children) {
        b.setAttribute('aria-pressed', b.dataset.category === category);
        if (b.dataset.category === category) centerFilter(b);
    }

    const currentURL = new URL(location.href);

    if (category === 'todo') {
        currentURL.searchParams.delete('filter');
    }
    else {
        currentURL.searchParams.set('filter', category);
    }

    history.replaceState(null, '', currentURL);
}

function createButtons() {
    if (loadingContainer) loadingContainer.remove();

    for (const category of ['todo', ...new Set(photos.map(f => f.category))]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'font-text';
        button.textContent = category;
        button.dataset.category = category;
        button.addEventListener('click', () => filterCategory(category));
        galleryFilters.append(button);
    }

    updateArrows();
}

galleryLoadMoreButton.addEventListener('click', loadMorePhotos);
filtersPrev.addEventListener('click', () => moveFilters(-1));
filtersNext.addEventListener('click', () => moveFilters(1));
galleryFilters.addEventListener('scroll', updateArrows, { passive: true });
new ResizeObserver(updateArrows).observe(galleryFilters);
document.fonts.ready.then(updateArrows);

smallScreen.addEventListener('change', () => {
    createColums();
    list.slice(0, visible).forEach(addPhoto);
});

try {
    const response = await fetch(GALLERY_URL);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    photos = await response.json();

    createButtons();

    const urlFilter = new URLSearchParams(location.search).get('filter');
    const filterExists = photos.some(f => f.category === urlFilter);
    filterCategory(filterExists ? urlFilter : 'todo');
} catch (error) {
    console.error(error);
    loadingSpinner.src = '/content/img/ui_photo_error.svg';
    loadingSpinner.alt = 'error';
    loadingSpinner.style.animation = "none";
    loadingText.textContent = 'No se pudo cargar la galería.';
}