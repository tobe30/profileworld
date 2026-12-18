const properties = [
  {
    title: 'Multi-unit Bungalow Compound',
    subtitle: 'Residential property with redevelopment potential',
    location: 'Life Camp, Abuja',
    price: '₦500,000,000',
    numeric: 500,
    type: 'Redevelopment',
    status: 'FOR SALE',
    beds: '6 beds + studio',
    baths: '3 units',
    size: '1,100 sqm',
    image: 'assets/life-camp-aerial.jpeg',
    slug: 'life-camp-compound',
    details: '1 unit 3-bedroom bungalow · 1 unit 2-bedroom bungalow plus studio apartment · 1 unit 1-bedroom bungalow · Gate house · Rear back space.\n\nRedevelopment potential: luxury terraces, luxury semi-detached houses, contemporary detached house, and more.\n\nTitle: C of O / R of O · Size: 1,100 sqm · Listed price: ₦500,000,000. Professional fee of 5% applies.'
  },
  {
    title: '8-bedroom Standalone Duplex',
    location: '14, Yalinga Street, Wuse 2, Abuja',
    price: '₦1,400,000,000',
    numeric: 1400,
    type: 'Duplex',
    status: 'FOR SALE',
    beds: '8 beds',
    baths: '3 living rooms',
    size: '649.73 sqm',
    image: 'assets/wuse-2-front.jpeg',
    gallery: ['assets/wuse-2-front.jpeg', 'assets/wuse-2-courtyard-1.jpeg', 'assets/wuse-2-courtyard-2.jpeg', 'assets/wuse-2-gate-1.jpeg', 'assets/wuse-2-gate-2.jpeg', 'assets/wuse-2-exterior.jpeg'],
    slug: 'wuse-2-duplex',
    details: '8-bedroom standalone duplex with 3 spacious living rooms.\n\nLocation: 14, Yalinga Street off Adetokunbo Ademola Crescent, Wuse 2, Abuja.\n\nLand size: 649.73 sqm · Price: ₦1,400,000,000 · Title: Right of Occupancy (R of O).\n\nNot located in an estate.'
  },
  {
    title: '4 Bedroom Detached Duplex', location: 'Lekki Phase 1, Lagos', price: '₦185,000,000', numeric: 185,
    type: 'Duplex', status: 'SAMPLE LISTING', beds: '4 beds', baths: '5 baths', size: '420 sqm',
    image: 'https://images.nigeriapropertycentre.com/properties/images/3216700/06921da41444bc-luxury-5-bedroom-smart-home-with-swimming-pool-and-bq-detached-duplexes-for-sale-lekki-lagos.jpeg', slug: 'sample-lekki-duplex', sample: true,
    details: 'Legacy sample listing restored from the previous website version. Confirm availability, price and property details before publishing as an active listing.'
  },
  {
    title: '3 Bedroom Serviced Apartment', location: 'Old Ikoyi, Lagos', price: '₦12,000,000 / yr', numeric: 12,
    type: 'Apartment', status: 'SAMPLE LISTING', beds: '3 beds', baths: '3 baths', size: '210 sqm',
    image: 'https://images.nigeriapropertycentre.com/properties/images/3326315/06983223c2e0e6-neatly-built-3bedroom-apartment-with-bqpoolgym-in-ikoyi-for-rent-ikoyi-lagos.jpeg', slug: 'sample-ikoyi-apartment', sample: true,
    details: 'Legacy sample listing restored from the previous website version. Confirm availability, price and property details before publishing as an active listing.'
  },
  {
    title: '4 Bedroom Terrace with BQ', location: 'Ajah, Lagos', price: '₦96,500,000', numeric: 96.5,
    type: 'Terrace', status: 'SAMPLE LISTING', beds: '4 beds', baths: '4 baths', size: '260 sqm',
    image: 'https://www.superiteafrica.com/uploads/property_image/IMG-20250702-WA0213.jpg', slug: 'sample-ajah-terrace', sample: true,
    details: 'Legacy sample listing restored from the previous website version. Confirm availability, price and property details before publishing as an active listing.'
  },
  {
    title: '5 Bedroom Family Home', location: 'GRA Ikeja, Lagos', price: '₦210,000,000', numeric: 210,
    type: 'Detached House', status: 'SAMPLE LISTING', beds: '5 beds', baths: '6 baths', size: '650 sqm',
    image: 'https://images.nigeriapropertycentre.com/properties/images/2985476/0687ac026dee98-on-1200sqm-land-6-bedroom-mansion-plus-study2-units-of-1-bedroom-bq-detached-duplexes-for-sale-gra-ikeja-lagos.jpg', slug: 'sample-ikeja-home', sample: true,
    details: 'Legacy sample listing restored from the previous website version. Confirm availability, price and property details before publishing as an active listing.'
  }
];

const galleryItems = [
  { title: 'Life Camp redevelopment opportunity', subtitle: 'Aerial property overview · Life Camp, Abuja', image: 'assets/life-camp-aerial.jpeg', slug: 'life-camp-compound' },
  { title: 'Standalone duplex frontage', subtitle: 'Wuse 2 · Abuja', image: 'assets/wuse-2-front.jpeg', slug: 'wuse-2-duplex' },
  { title: 'Courtyard view', subtitle: 'Wuse 2 · Abuja', image: 'assets/wuse-2-courtyard-1.jpeg', slug: 'wuse-2-duplex' },
  { title: 'Courtyard and building entrance', subtitle: 'Wuse 2 · Abuja', image: 'assets/wuse-2-courtyard-2.jpeg', slug: 'wuse-2-duplex' },
  { title: 'Residence and front gate', subtitle: 'Wuse 2 · Abuja', image: 'assets/wuse-2-gate-1.jpeg', slug: 'wuse-2-duplex' },
  { title: 'Property exterior', subtitle: 'Wuse 2 · Abuja', image: 'assets/wuse-2-gate-2.jpeg', slug: 'wuse-2-duplex' },
  { title: 'Duplex and street frontage', subtitle: 'Wuse 2 · Abuja', image: 'assets/wuse-2-exterior.jpeg', slug: 'wuse-2-duplex' },
];

const grid = document.getElementById('propertyGrid');
function card(p) {
  return `<div class="col-md-6 col-lg-4"><article class="property-card" role="button" tabindex="0" data-slug="${p.slug}" aria-label="View ${p.title}"><div class="property-image"><img src="${p.image}" alt="${p.title} in ${p.location}" loading="lazy"><span class="status-badge${p.sample ? ' sample-badge' : ''}">${p.status}</span><button class="favorite" type="button" aria-label="Save ${p.title}" onclick="event.stopPropagation();this.classList.toggle('saved');this.textContent=this.classList.contains('saved')?'♥':'♡'">♡</button></div><div class="property-info"><h3>${p.title}</h3><p class="property-location">⌖ &nbsp;${p.location}</p><p class="property-price">${p.price}</p><div class="property-meta"><span>▱ ${p.beds}</span><span>♧ ${p.baths}</span><span>⌗ ${p.size}</span></div></div></article></div>`;
}

function render(list) {
  grid.innerHTML = list.map(card).join('');
  document.getElementById('listingCount').textContent = `${list.length} ${list.length === 1 ? 'listing' : 'listings'}`;
  document.getElementById('noResults').classList.toggle('d-none', list.length > 0);
}

render(properties);
document.getElementById('videoGrid').innerHTML = galleryItems.map(item => `<div class="col-md-6 col-lg-4"><article class="video-card gallery-card" role="button" tabindex="0" data-slug="${item.slug}"><div class="video-thumb"><img src="${item.image}" alt="${item.title}" loading="lazy"></div><div class="video-info"><h3>${item.title}</h3><p>${item.subtitle}</p></div></article></div>`).join('');

document.getElementById('propertySearch').addEventListener('submit', event => {
  event.preventDefault();
  const location = document.getElementById('locationInput').value.trim().toLowerCase();
  const price = document.getElementById('priceInput').value;
  const type = document.getElementById('typeInput').value;
  const filtered = properties.filter(p =>
    (!location || p.location.toLowerCase().includes(location) || p.title.toLowerCase().includes(location)) &&
    (!type || p.type === type) &&
    (!price || (price === 'under1000' && p.numeric < 1000) || (price === 'over1000' && p.numeric >= 1000))
  );
  render(filtered);
  document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
});

const nav = document.getElementById('navPopover');
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const visible = nav.classList.toggle('show');
  menu.setAttribute('aria-expanded', visible);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('show');
  menu.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) {
    nav.classList.remove('show');
    menu.setAttribute('aria-expanded', 'false');
  }
});

const modalElement = document.getElementById('propertyModal');
const modal = window.bootstrap ? new bootstrap.Modal(modalElement) : null;
function showProperty(slug, imageOverride) {
  const p = properties.find(item => item.slug === slug);
  if (!p || !modal) return;
  const modalImage = document.getElementById('modalImage');
  modalImage.src = imageOverride || p.image;
  modalImage.alt = p.title;
  document.getElementById('modalStatus').textContent = p.status;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalLocation').textContent = `⌖  ${p.location}`;
  document.getElementById('modalPrice').textContent = p.price;
  document.getElementById('modalDetails').textContent = p.details;
  document.getElementById('modalWhatsapp').textContent = 'Email Profilledworld Homes about this property';
  document.getElementById('modalWhatsapp').href = `mailto:zitaholdings311@gmail.com?subject=${encodeURIComponent(`Inquiry: ${p.title}`)}`;
  modal.show();
}

grid.addEventListener('click', event => {
  const propertyCard = event.target.closest('.property-card');
  if (propertyCard && !event.target.closest('.favorite')) showProperty(propertyCard.dataset.slug);
});
grid.addEventListener('keydown', event => {
  const propertyCard = event.target.closest('.property-card');
  if (propertyCard && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    showProperty(propertyCard.dataset.slug);
  }
});
document.getElementById('videoGrid').addEventListener('click', event => {
  const galleryCard = event.target.closest('.gallery-card');
  if (galleryCard) showProperty(galleryCard.dataset.slug, galleryItems.find(item => item.image === galleryCard.querySelector('img').getAttribute('src'))?.image);
});
document.getElementById('videoGrid').addEventListener('keydown', event => {
  const galleryCard = event.target.closest('.gallery-card');
  if (galleryCard && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    showProperty(galleryCard.dataset.slug, galleryCard.querySelector('img').getAttribute('src'));
  }
});
