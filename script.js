const characters = [
  {
    name: 'Hello Kitty',
    image: 'imagenes/hellokitty.jpg',
    imageAlt: 'Hello Kitty',
    themeClass: 'hello-kitty',
    color: '#f48ca3',
    description: 'La gatita icónica de Sanrio con su clásico lazo rojo y espíritu amistoso.',
    curiosities: ['Su cumpleaños es el 1 de noviembre.', 'No tiene boca para que cada persona pueda interpretar su expresión.']
  },
  {
    name: 'My Melody',
    image: 'imagenes/mymelody.jpg',
    imageAlt: 'My Melody',
    themeClass: 'my-melody',
    color: '#ff9cc4',
    description: 'La dulce conejita rosa que ama los dulces y los abrazos suaves.',
    curiosities: ['Vive en el bosque de Marilandia.', 'Su mejor amiga es una ardilla llamada Flat.']
  },
  {
    name: 'Kuromi',
    image: 'imagenes/kuromi.png',
    imageAlt: 'Kuromi',
    themeClass: 'kuromi',
    color: '#9b80ff',
    description: 'La rival traviesa de My Melody con estilo punk y mucho corazón secreto.',
    curiosities: ['Es fanática de la escritura de diario.', 'Ama la música rock y las bromas dulces.']
  },
  {
    name: 'Cinnamoroll',
    image: 'imagenes/cinnamoroll.jpg',
    imageAlt: 'Cinnamoroll',
    themeClass: 'cinnamoroll',
    color: '#8fcdfc',
    description: 'El perrito de orejas largas que flota entre nubes y pasteles celestes.',
    curiosities: ['Su aroma recuerda a canela.', 'Le encanta el café y los croissants.']
  },
  {
    name: 'Pompompurin',
    image: 'imagenes/pompompurin.jpg',
    imageAlt: 'Pompompurin',
    themeClass: 'pompompurin',
    color: '#f7d569',
    description: 'El golden retriever adorable con boina marrón y amor por los postres.',
    curiosities: ['Es un amante de los flanes.', 'Su mejor amigo es un ratón llamado Muffin.']
  },
  {
    name: 'Keroppi',
    image: 'imagenes/keroppi.jpg',
    imageAlt: 'Keroppi',
    themeClass: 'keroppi',
    color: '#7bd88f',
    description: 'El sapito feliz que vive en un jardín verde y siempre está animado.',
    curiosities: ['Su familia es numerosa y amorosa.', 'Tiene una gran pasión por el fútbol.']
  },
  {
    name: 'Badtz-Maru',
    image: 'imagenes/badtzmaru.png',
    imageAlt: 'Badtz-Maru',
    themeClass: 'badtz-maru',
    color: '#70b5ff',
    description: 'El pingüino rebelde con actitud cool y espíritu juguetón.',
    curiosities: ['Su nombre significa “pésimo” en japonés.', 'Sueña con ser un emprendedor famoso.']
  },
  {
    name: 'Little Twin Stars',
    image: 'imagenes/littletwinsstars.jpg',
    imageAlt: 'Little Twin Stars',
    themeClass: 'little-twin-stars',
    color: '#94b6ff',
    description: 'Kiki y Lala, los inseparables gemelos estelares llenos de magia suave.',
    curiosities: ['Uno es azul y otro es rosa pastel.', 'Viajan por las estrellas haciéndose amigos.']
  },
  {
    name: 'Chococat',
    image: 'imagenes/chococat.jpg',
    imageAlt: 'Chococat',
    themeClass: 'chococat',
    color: '#a5b2f2',
    description: 'El gato curioso y elegante que siempre está atento a nuevas aventuras.',
    curiosities: ['Le encantan los gadgets y descubrir misterios.', 'Su collar es su accesorio favorito.']
  },
  {
    name: 'Tuxedosam',
    image: 'imagenes/tuxedosam.png',
    imageAlt: 'Tuxedosam',
    themeClass: 'tuxedosam',
    color: '#7ba7ff',
    description: 'El pingüino con chaqueta y sombrero que siempre irradia ternura elegante.',
    curiosities: ['Vive en el polo sur con su colección de sombreros.', 'Le encanta la comida y la moda retro.']
  }
];

const cardsGrid = document.getElementById('cardsGrid');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');

const createCard = character => {
  const card = document.createElement('article');
  card.className = 'card';
  card.style.setProperty('--accent', character.color);
  card.innerHTML = `
    <div class="card-image ${character.themeClass}">
      <img class="card-img" src="${character.image}" alt="${character.imageAlt}">
    </div>
    <div class="card-body">
      <h2 class="card-name">${character.name}</h2>
      <p class="card-description">${character.description}</p>
      <ul class="card-list">
        ${character.curiosities.map(item => `<li>${item}</li>`).join('')}
      </ul>
    </div>
  `;
  return card;
};

const renderCards = list => {
  cardsGrid.innerHTML = '';
  if (list.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');
  const fragment = document.createDocumentFragment();
  list.forEach(character => fragment.appendChild(createCard(character)));
  cardsGrid.appendChild(fragment);
};

const searchCharacters = query => {
  const search = query.trim().toLowerCase();
  if (!search) {
    return characters;
  }
  return characters.filter(character => {
    const content = `${character.name} ${character.description} ${character.curiosities.join(' ')}`.toLowerCase();
    return content.includes(search);
  });
};

searchInput.addEventListener('input', event => {
  const results = searchCharacters(event.target.value);
  renderCards(results);
});

renderCards(characters);
