// ============================================
// LUMIA Flores - JavaScript
// ============================================

// Language Dictionary
const translations = {
    es: {
        'nav.home': 'Inicio',
        'nav.catalog': 'Catálogo',
        'nav.about': 'Nosotros',
        'hero.eyebrow': 'Arte Floral por la Familia García',
        'hero.title': 'Flores que emocionan',
        'hero.subtitle': 'Entrega en 2 horas en toda España',
        'hero.viewCatalog': 'Ver catálogo',
        'hero.whatsapp': 'Hablar por WhatsApp',
        'about.title': 'Nuestra Esencia',
        'about.textTitle': 'Nuestra Esencia',
        'about.text1': 'Lumia Flores es el legado de la familia García.',
        'about.text2': 'Unimos 10 años de tradición artesanal en nuestras tiendas de Madrid con un servicio moderno que llega a toda España.',
        'about.text3': 'Cada ramo es una pieza de arte creada con pasión y atención al detalle.',
        'about.cta': 'Conoce nuestra historia →',
        'reviews.title': 'Lo que dicen nuestros clientes',
        'review1.text': '"Las flores más hermosas que he recibido. La entrega fue rápida y el arreglo perfecto. ¡Definitivamente volveré a pedir!"',
        'review2.text': '"Increíble servicio. Pedí un ramo para el cumpleaños de mi madre y quedó encantada. La calidad es excepcional."',
        'review3.text': '"LUMIA Flores ha sido mi elección para todas las ocasiones especiales. Siempre superan mis expectativas."',
        'review4.text': '"El servicio al cliente es excelente y las flores siempre frescas. Recomiendo LUMIA Flores sin dudarlo."',
        'feature1.title': 'Pago seguro',
        'feature1.text': 'Múltiples métodos de pago seguros y protegidos',
        'feature2.title': 'Entrega en 2 horas',
        'feature2.text': 'Entrega rápida en toda España',
        'feature3.title': 'Flores frescas diarias',
        'feature3.text': 'Seleccionamos las mejores flores cada día',
        'footer.location': 'Madrid, España',
        'footer.navigation': 'Navegación',
        'footer.follow': 'Síguenos',
        'footer.instagram': 'Instagram',
        'footer.whatsapp': 'WhatsApp',
        'footer.copyright': '© {year} LUMIA Flores. Todos los derechos reservados.',
        'catalog.title': 'Catálogo',
        'catalog.subtitle': 'Ramos y arreglos hechos a mano en Madrid. Entrega en 2 horas en toda España.',
        'product.viewDetails': 'Ver detalles',
        'product.defaultName': 'Ramo Elegante',
        'product.defaultDescription': 'Un hermoso arreglo floral que combina rosas rojas, liliums blancos y eucalipto. Perfecto para expresar tus sentimientos más profundos en cualquier ocasión especial.',
        'product.fresh': 'Flores frescas',
        'product.gift': 'Perfecto para regalos',
        'product.delivery': 'Entrega el mismo día disponible',
        'product.buyNow': 'Comprar ahora',
        'product.whatsapp': 'Pedir por WhatsApp',
        'checkout.title': 'Finalizar compra',
        'checkout.contactInfo': 'Información de contacto',
        'checkout.name': 'Nombre completo',
        'checkout.email': 'Correo electrónico',
        'checkout.phone': 'Teléfono',
        'checkout.deliveryInfo': 'Información de entrega',
        'checkout.address': 'Dirección',
        'checkout.city': 'Ciudad',
        'checkout.postal': 'Código postal',
        'checkout.paymentInfo': 'Información de pago',
        'checkout.cardName': 'Nombre en la tarjeta',
        'checkout.cardNumber': 'Número de tarjeta',
        'checkout.cardExpiry': 'Fecha de vencimiento',
        'checkout.cardCVV': 'CVV',
        'checkout.submit': 'Confirmar pedido',
        'checkout.orderSummary': 'Resumen del pedido',
        'checkout.defaultProduct': 'Ramo Elegante',
        'checkout.subtotal': 'Subtotal',
        'checkout.delivery': 'Entrega',
        'checkout.free': 'Gratis',
        'checkout.total': 'Total',
        'nav.cart': 'Cesta',
        'topbar': 'Entrega en 2 horas en toda España — Excepto ramos de novia',
        'bs.title': 'Más vendidos',
        'bs.sub': 'Los ramos que más regalan nuestros clientes esta semana',
        'bs.all': 'Ver todo el catálogo',
        'news.title': 'Suscríbete y recibe novedades y ofertas exclusivas',
        'news.placeholder': 'tu@email.com',
        'news.button': 'Suscribirse',
        'news.ok': '¡Gracias! Te escribiremos pronto.',
        'footer.write': 'Escríbenos',
        'footer.contact': 'Contacto',
        'footer.case': 'Proyecto de Aisen Studio · Ver el caso',
        'product.back': '← Volver al catálogo',
        'product.more': 'Ver más ramos',
        'product.note': 'Garantía de frescura: solo utilizamos flores cortadas el mismo día, seleccionadas a mano para tu ramo.',
        'club.hello': 'Hola, María',
        'club.points': 'TUS PUNTOS',
        'club.level': 'Nivel Jardín · 260 pts para tu próximo ramo',
        'club.rewards': 'RECOMPENSAS',
        'club.r1': 'Ramo de Rosas Burdeos',
        'club.r2': 'Ramo Primaveral',
        'club.r2s': 'Envío gratis · 300 pts',
        'club.cta': 'CANJEAR PUNTOS',
        'club.title': 'Únete a Lumia Club',
        'club.text': 'Descarga nuestra app y accede a colecciones exclusivas, gestiona tus fechas especiales con recordatorios personalizados y disfruta de ventajas solo para miembros.',
        'badge1': 'Flores 100% frescas',
        'badge2': 'Entrega garantizada',
        'badge3': 'Premio mejor floristería 2025',
        'badge4': 'Pago 100% seguro',
        'badge5': 'Hecho a mano en Madrid'
    },
    en: {
        'nav.home': 'Home',
        'nav.catalog': 'Catalog',
        'nav.about': 'About',
        'hero.eyebrow': 'Floral Art by the García Family',
        'hero.title': 'Flowers that move your heart',
        'hero.subtitle': 'Delivery in 2 hours across Spain',
        'hero.viewCatalog': 'View catalog',
        'hero.whatsapp': 'Chat on WhatsApp',
        'about.title': 'Our Essence',
        'about.textTitle': 'Our Essence',
        'about.text1': 'Lumia Flores is the legacy of the García family.',
        'about.text2': 'We unite 10 years of artisanal tradition in our Madrid stores with a modern service that reaches all of Spain.',
        'about.text3': 'Each bouquet is a work of art created with passion and attention to detail.',
        'about.cta': 'Learn our story →',
        'reviews.title': 'What our customers say',
        'review1.text': '"The most beautiful flowers I have ever received. The delivery was fast and the arrangement perfect. I will definitely order again!"',
        'review2.text': '"Incredible service. I ordered a bouquet for my mother\'s birthday and she was delighted. The quality is exceptional."',
        'review3.text': '"LUMIA Flores has been my choice for all special occasions. They always exceed my expectations."',
        'review4.text': '"The customer service is excellent and the flowers are always fresh. I recommend LUMIA Flores without hesitation."',
        'feature1.title': 'Secure payment',
        'feature1.text': 'Multiple secure and protected payment methods',
        'feature2.title': '2-hour delivery',
        'feature2.text': 'Fast delivery across Spain',
        'feature3.title': 'Fresh flowers daily',
        'feature3.text': 'We select the best flowers every day',
        'footer.location': 'Madrid, Spain',
        'footer.navigation': 'Navigation',
        'footer.follow': 'Follow Us',
        'footer.instagram': 'Instagram',
        'footer.whatsapp': 'WhatsApp',
        'footer.copyright': '© {year} LUMIA Flores. All rights reserved.',
        'catalog.title': 'Catalog',
        'catalog.subtitle': 'Bouquets and arrangements made by hand in Madrid. 2-hour delivery across Spain.',
        'product.viewDetails': 'View details',
        'product.defaultName': 'Elegant Bouquet',
        'product.defaultDescription': 'A beautiful floral arrangement combining red roses, white lilies, and eucalyptus. Perfect for expressing your deepest feelings on any special occasion.',
        'product.fresh': 'Fresh flowers',
        'product.gift': 'Perfect for gifts',
        'product.delivery': 'Same-day delivery available',
        'product.buyNow': 'Buy now',
        'product.whatsapp': 'Order via WhatsApp',
        'checkout.title': 'Checkout',
        'checkout.contactInfo': 'Contact Information',
        'checkout.name': 'Full name',
        'checkout.email': 'Email',
        'checkout.phone': 'Phone',
        'checkout.deliveryInfo': 'Delivery Information',
        'checkout.address': 'Address',
        'checkout.city': 'City',
        'checkout.postal': 'Postal code',
        'checkout.paymentInfo': 'Payment Information',
        'checkout.cardName': 'Name on card',
        'checkout.cardNumber': 'Card number',
        'checkout.cardExpiry': 'Expiry date',
        'checkout.cardCVV': 'CVV',
        'checkout.submit': 'Confirm order',
        'checkout.orderSummary': 'Order Summary',
        'checkout.defaultProduct': 'Elegant Bouquet',
        'checkout.subtotal': 'Subtotal',
        'checkout.delivery': 'Delivery',
        'checkout.free': 'Free',
        'checkout.total': 'Total',
        'nav.cart': 'Cart',
        'topbar': '2-hour delivery across Spain — except bridal bouquets',
        'bs.title': 'Best sellers',
        'bs.sub': 'The bouquets our customers gift most this week',
        'bs.all': 'View full catalog',
        'news.title': 'Subscribe for news and exclusive offers',
        'news.placeholder': 'you@email.com',
        'news.button': 'Subscribe',
        'news.ok': 'Thank you! We will be in touch soon.',
        'footer.write': 'Write to us',
        'footer.contact': 'Contact',
        'footer.case': 'A project by Aisen Studio · View the case study',
        'product.back': '← Back to catalog',
        'product.more': 'See more bouquets',
        'product.note': 'Freshness guarantee: we only use flowers cut the same day, hand-picked for your bouquet.',
        'club.hello': 'Hello, María',
        'club.points': 'YOUR POINTS',
        'club.level': 'Garden level · 260 pts to your next bouquet',
        'club.rewards': 'REWARDS',
        'club.r1': 'Burgundy Roses Bouquet',
        'club.r2': 'Spring Bouquet',
        'club.r2s': 'Free delivery · 300 pts',
        'club.cta': 'REDEEM POINTS',
        'club.title': 'Join Lumia Club',
        'club.text': 'Download our app to access exclusive collections, manage your special dates with personalised reminders and enjoy members-only benefits.',
        'badge1': '100% fresh flowers',
        'badge2': 'Guaranteed delivery',
        'badge3': 'Best florist award 2025',
        'badge4': '100% secure payment',
        'badge5': 'Handmade in Madrid'
    }
};

// Product Data
const products = [
    {
        id: 1,
        name: { es: 'Ramo de Rosas Burdeos', en: 'Burgundy Roses Bouquet' },
        description: { es: 'Un clásico atemporal que expresa amor y pasión. Rosas burdeos con dalias, eucalipto y flores de temporada.', en: 'A timeless classic that expresses love and passion. Burgundy roses with dahlias, eucalyptus and seasonal flowers.' },
        price: 45.00,
        image: './assets/product31.webp'
    },
    {
        id: 2,
        name: { es: 'Ramo Primaveral', en: 'Spring Bouquet' },
        description: { es: 'Una explosión de colores primaverales con tulipanes, margaritas y flores silvestres.', en: 'A burst of spring colors with tulips, daisies, and wildflowers.' },
        price: 38.00,
        image: './assets/product3.webp'
    },
    
    {
        id: 3,
        name: { es: 'Arreglo Elegante', en: 'Elegant Arrangement' },
        description: { es: 'Liliums blancos y rosas rosadas en un arreglo sofisticado y elegante.', en: 'White lilies and pink roses in a sophisticated and elegant arrangement.' },
        price: 52.00,
        image: './assets/product4.webp'
    },
    {
        id: 4,
        name: { es: 'Ramo Romántico', en: 'Romantic Bouquet' },
        description: { es: 'Rosas rosadas y peonías en tonos suaves que transmiten dulzura y romanticismo.', en: 'Pink roses and peonies in soft tones that convey sweetness and romance.' },
        price: 48.00,
        image: './assets/product5.webp'
    },
    {
        id: 5,
        name: { es: 'Arreglo Exótico', en: 'Exotic Arrangement' },
        description: { es: 'Orquídeas y flores tropicales que añaden un toque exótico y sofisticado.', en: 'Orchids and tropical flowers that add an exotic and sophisticated touch.' },
        price: 65.00,
        image: './assets/product6.webp'
    },
    {
        id: 6,
        name: { es: 'Ramo de Rosas Melocotón', en: 'Peach Roses Bouquet' },
        description: { es: 'Rosas en tono melocotón que traen calidez y alegría a cualquier espacio.', en: 'Peach roses that bring warmth and joy to any space.' },
        price: 35.00,
        image: './assets/product7.webp'
    },
    {
        id: 7,
        name: { es: 'Arreglo Minimalista', en: 'Minimalist Arrangement' },
        description: { es: 'Diseño limpio y moderno con flores blancas y verdes en un estilo minimalista.', en: 'Clean and modern design with white and green flowers in a minimalist style.' },
        price: 42.00,
        image: './assets/product8.webp'
    },
    {
        id: 8,
        name: { es: 'Ramo de Rosas y Eucalipto', en: 'Roses and Eucalyptus Bouquet' },
        description: { es: 'Rosas en tonos blancos y melocotón con ramas de eucalipto, para un ambiente tranquilo y elegante.', en: 'White and peach roses with eucalyptus branches for a calm, elegant mood.' },
        price: 40.00,
        image: './assets/product9.webp'
    },
    {
        id: 9,
        name: { es: 'Arreglo Festivo', en: 'Festive Arrangement' },
        description: { es: 'Una combinación vibrante de flores de temporada perfecta para celebraciones.', en: 'A vibrant combination of seasonal flowers perfect for celebrations.' },
        price: 55.00,
        image: './assets/product10.webp'
    },
    {
        id: 10,
        name: { es: 'Ramo Clásico', en: 'Classic Bouquet' },
        description: { es: 'Rosas blancas y rojas en un arreglo clásico que nunca pasa de moda.', en: 'White and red roses in a classic arrangement that never goes out of style.' },
        price: 50.00,
        image: './assets/product11.webp'
    },
    {
        id: 11,
        name: { es: 'Arreglo Delicado', en: 'Delicate Arrangement' },
        description: { es: 'Peonías y rosas en tonos pastel que crean una atmósfera suave y delicada.', en: 'Peonies and roses in pastel tones that create a soft and delicate atmosphere.' },
        price: 58.00,
        image: './assets/product12.webp'
    },
    {
        id: 12,
        name: { es: 'Ramo de Campo', en: 'Wildflower Bouquet' },
        description: { es: 'Flores silvestres naturales que evocan la belleza del campo y la naturaleza.', en: 'Natural wildflowers that evoke the beauty of the countryside and nature.' },
        price: 32.00,
        image: './assets/product13.webp'
    },
    {
        id: 13,
        name: { es: 'Arreglo Premium', en: 'Premium Arrangement' },
        description: { es: 'Una selección exclusiva de las mejores flores en un arreglo de lujo.', en: 'An exclusive selection of the finest flowers in a luxury arrangement.' },
        price: 75.00,
        image: './assets/product14.webp'
    },
    {
        id: 14,
        name: { es: 'Caja Regalo LUMIA', en: 'LUMIA Gift Box' },
        description: { es: 'Una elegante caja regalo con el logo LUMIA. Perfecta para añadir a cualquier ramo o como regalo independiente. Embalaje premium que refleja la identidad de nuestra marca.', en: 'An elegant gift box with the LUMIA logo. Perfect to add to any bouquet or as a standalone gift. Premium packaging that reflects our brand identity.' },
        price: 25.00,
        image: './assets/regalo_product15.webp'
    },
    {
        id: 15,
        name: { es: 'Arreglo de Otoño', en: 'Autumn Arrangement' },
        description: { es: 'Flores en tonos ocres, naranjas y burdeos con el calor del otoño.', en: 'Ochre, orange and burgundy flowers with the warmth of autumn.' },
        price: 60.00,
        image: './assets/product16.webp'
    },
    {
        id: 16,
        name: { es: 'Ramo de Rosas Silvestres', en: 'Wild Roses Bouquet' },
        description: { es: 'Rosas melocotón con pequeñas flores silvestres, sencillas y con encanto.', en: 'Peach roses with small wildflowers, simple and charming.' },
        price: 28.00,
        image: './assets/product17.webp'
    },
    {
        id: 17,
        name: { es: 'Arreglo Moderno', en: 'Modern Arrangement' },
        description: { es: 'Diseño contemporáneo con flores exóticas y follaje moderno.', en: 'Contemporary design with exotic flowers and modern foliage.' },
        price: 68.00,
        image: './assets/product18.webp'
    },
    {
        id: 18,
        name: { es: 'Ramo Verde y Blanco', en: 'Green and White Bouquet' },
        description: { es: 'Flores blancas con toques rosados y mucho verde, un ramo fresco y natural.', en: 'White flowers with touches of pink and plenty of green, a fresh, natural bouquet.' },
        price: 40.00,
        image: './assets/product19.webp'
    },
    {
        id: 19,
        name: { es: 'Arreglo Lujoso', en: 'Luxury Arrangement' },
        description: { es: 'Una combinación exclusiva de flores premium en un arreglo de máxima calidad.', en: 'An exclusive combination of premium flowers in a top-quality arrangement.' },
        price: 85.00,
        image: './assets/product20.webp'
    },
    {
        id: 20,
        name: { es: 'Ramo de Peonías', en: 'Peony Bouquet' },
        description: { es: 'Peonías exuberantes en tonos rosados que desprenden elegancia y feminidad.', en: 'Lush peonies in pink tones that exude elegance and femininity.' },
        price: 55.00,
        image: './assets/product21.webp'
    },
    {
        id: 21,
        name: { es: 'Arreglo Natural', en: 'Natural Arrangement' },
        description: { es: 'Flores y follaje natural que recrean la belleza del jardín en tu hogar.', en: 'Natural flowers and foliage that recreate the beauty of the garden in your home.' },
        price: 45.00,
        image: './assets/product22.webp'
    },
    {
        id: 22,
        name: { es: 'Ramo de Calas y Rosas', en: 'Calla Lilies and Roses Bouquet' },
        description: { es: 'Calas burdeos con rosas blancas y oscuras, un ramo sofisticado y atrevido.', en: 'Burgundy calla lilies with white and dark roses, a sophisticated, daring bouquet.' },
        price: 70.00,
        image: './assets/product23.webp'
    },
    {
        id: 23,
        name: { es: 'Arreglo Colorido', en: 'Colorful Arrangement' },
        description: { es: 'Una paleta vibrante de colores que llena de energía y alegría cualquier espacio.', en: 'A vibrant palette of colors that fills any space with energy and joy.' },
        price: 48.00,
        image: './assets/product24.webp'
    },
    {
        id: 24,
        name: { es: 'Ramo de Peonías Fucsia', en: 'Fuchsia Peony Bouquet' },
        description: { es: 'Peonías fucsia de color intenso, perfectas para una ocasión especial.', en: 'Intense fuchsia peonies, perfect for a special occasion.' },
        price: 50.00,
        image: './assets/product25.webp'
    },
    {
        id: 25,
        name: { es: 'Arreglo Rustico', en: 'Rustic Arrangement' },
        description: { es: 'Flores de campo y follaje natural en un estilo rústico y acogedor.', en: 'Field flowers and natural foliage in a rustic and cozy style.' },
        price: 38.00,
        image: './assets/product26.webp'
    },
    {
        id: 26,
        name: { es: 'Ramo de Ranúnculos', en: 'Ranunculus Bouquet' },
        description: { es: 'Ranúnculos en tonos melocotón y crema, delicados y llenos de luz.', en: 'Ranunculus in peach and cream tones, delicate and full of light.' },
        price: 35.00,
        image: './assets/product27.webp'
    },
    {
        id: 27,
        name: { es: 'Arreglo Sofisticado', en: 'Sophisticated Arrangement' },
        description: { es: 'Diseño refinado con flores premium en una composición sofisticada.', en: 'Refined design with premium flowers in a sophisticated composition.' },
        price: 72.00,
        image: './assets/product28.webp'
    },
    {
        id: 28,
        name: { es: 'Ramo de Peonías Rojas y Blancas', en: 'Red and White Peony Bouquet' },
        description: { es: 'Peonías rojas y blancas con eucalipto, un contraste cálido y elegante.', en: 'Red and white peonies with eucalyptus, a warm, elegant contrast.' },
        price: 42.00,
        image: './assets/product29.webp'
    },
    {
        id: 29,
        name: { es: 'Arreglo Exclusivo', en: 'Exclusive Arrangement' },
        description: { es: 'Una selección única de flores raras y exóticas en un arreglo exclusivo.', en: 'A unique selection of rare and exotic flowers in an exclusive arrangement.' },
        price: 90.00,
        image: './assets/product30.webp'
    },
    {
        id: 30,
        name: { es: 'Ramo de Rosas Mixtas', en: 'Mixed Roses Bouquet' },
        description: { es: 'Una combinación armoniosa de rosas en diferentes colores y variedades.', en: 'A harmonious combination of roses in different colors and varieties.' },
        price: 52.00,
        image: './assets/product1.webp'
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language (also renders product cards)
    setLanguage(currentLanguage());

    // Language switcher
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            localStorage.setItem('lumia-lang', lang);
            setLanguage(lang);
        });
    });

    // Handle checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
        loadCheckoutSummary();
    }
    
    // Mobile menu
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    if (burger && menu) {
        const toggle = open => {
            menu.classList.toggle('is-open', open);
            burger.setAttribute('aria-expanded', String(open));
        };
        burger.addEventListener('click', () => toggle(!menu.classList.contains('is-open')));
        menu.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
        document.addEventListener('click', e => { if (!e.target.closest('.lumia-nav')) toggle(false); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
    }

    // Newsletter (demo: nothing is sent)
    const newsletter = document.getElementById('newsletter');
    if (newsletter) {
        newsletter.addEventListener('submit', function(e) {
            e.preventDefault();
            const ok = document.createElement('p');
            ok.className = 'lumia-newsletter_ok';
            ok.setAttribute('role', 'status');
            ok.setAttribute('data-i18n', 'news.ok');
            ok.textContent = translations[currentLanguage()]['news.ok'];
            this.replaceWith(ok);
        });
    }

    // Scroll reveal for bestseller cards and features
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const io = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
        }), { rootMargin: '0px 0px -10% 0px' });
        document.querySelectorAll('.lumia-feature').forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = (i * 0.1) + 's';
            io.observe(el);
        });
    }
});

// Language Functions
function setLanguage(lang) {
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            let text = translations[lang][key];
            // Replace {year} placeholder if exists
            if (text.includes('{year}')) {
                text = text.replace('{year}', new Date().getFullYear());
            }
            element.textContent = text;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = translations[lang][el.getAttribute('data-i18n-placeholder')];
    });

    // Re-render product content in the chosen language
    renderCards('products-grid', products);
    renderCards('bestsellers-grid', BESTSELLER_IDS.map(id => products.find(p => p.id === id)), true);
    if (document.getElementById('product-name')) loadProduct();
}

function currentLanguage() {
    return localStorage.getItem('lumia-lang') === 'en' ? 'en' : 'es';
}

// Product cards: catalog and "Más vendidos"
const BESTSELLER_IDS = [1, 4, 3, 2];

function renderCards(gridId, items, bestsellers) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    const lang = currentLanguage();
    grid.innerHTML = items.map((p, i) => `
        <a href="./product.html?id=${p.id}" class="lumia-bs_card"${bestsellers ? ` data-event="bestseller_clicked" data-product-id="${p.id}" data-position="${i + 1}" data-price="${p.price}"` : ''}>
            <div class="lumia-bs_media">${bestsellers && i === 0 ? '<span class="lumia-bs_badge">Top</span>' : ''}<img src="${p.image}" alt="${p.name[lang]}" class="lumia-bs_img" loading="lazy" width="900" height="1125"></div>
            <h3 class="lumia-bs_name">${p.name[lang]}</h3>
            <div class="lumia-bs_row"><span class="lumia-bs_price">€${p.price.toFixed(2)}</span><span class="lumia-bs_cta">${translations[lang]['product.viewDetails']}</span></div>
        </a>`).join('');
}

// Product Page Functions
function loadProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    const product = products.find(p => p.id === productId) || products[0];
    const currentLang = currentLanguage();

    const nameElement = document.getElementById('product-name');
    const descElement = document.getElementById('product-description');
    const priceElement = document.getElementById('product-price');
    const imageElement = document.getElementById('product-image');

    if (nameElement) nameElement.textContent = product.name[currentLang];
    if (descElement) descElement.textContent = product.description[currentLang];
    if (priceElement) priceElement.textContent = `€${product.price.toFixed(2)}`;
    if (imageElement) {
        imageElement.src = product.image;
        imageElement.alt = product.name[currentLang];
    }
    
    document.title = `${product.name[currentLang]} - LUMIA Flores`;

    // Store product in sessionStorage for checkout
    sessionStorage.setItem('selectedProduct', JSON.stringify({
        id: product.id,
        name: product.name[currentLang],
        price: product.price,
        image: product.image
    }));
}

// Checkout Functions
function loadCheckoutSummary() {
    const productData = JSON.parse(sessionStorage.getItem('selectedProduct') || '{}');
    
    if (Object.keys(productData).length === 0) {
        // Default product if none selected
        const defaultProduct = products[0];
        const currentLang = currentLanguage();
        productData.id = defaultProduct.id;
        productData.name = defaultProduct.name[currentLang];
        productData.price = defaultProduct.price;
        productData.image = defaultProduct.image;
    }

    const summaryImage = document.getElementById('summary-image');
    const summaryName = document.getElementById('summary-name');
    const summaryPrice = document.getElementById('summary-price');
    const subtotal = document.getElementById('subtotal');
    const total = document.getElementById('total');

    if (summaryImage) summaryImage.src = productData.image;
    if (summaryName) summaryName.textContent = productData.name;
    if (summaryPrice) summaryPrice.textContent = `€${productData.price.toFixed(2)}`;
    if (subtotal) subtotal.textContent = `€${productData.price.toFixed(2)}`;
    if (total) total.textContent = `€${productData.price.toFixed(2)}`;
}

function handleCheckout(e) {
    e.preventDefault();
    alert('Gracias por tu pedido. Te contactaremos pronto para confirmar los detalles.\n\nThank you for your order. We will contact you soon to confirm the details.');
    // In a real application, this would send data to a server
}
