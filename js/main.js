document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderSpecTable();
    initMobileMenu();
    updateYear();
    applyTranslations();
});

function t(key) {
    return translations.en[key] || key;
}

function applyTranslations() {
    const map = {
        'nav-products': 'navProducts',
        'nav-why-us': 'navWhyUs',
        'nav-specs': 'navSpecs',
        'nav-contact': 'navContact',
        'nav-request-quote': 'requestQuote',
        'hero-badge': 'badge',
        'hero-title': 'heroTitle',
        'hero-lead': 'heroLead',
        'hero-view-catalog': 'viewCatalog',
        'hero-bulk-inquiry': 'bulkInquiry',
        'stat-lines': 'statLines',
        'stat-battery': 'statBattery',
        'stat-connection': 'statConnection',
        'why-sub': 'whySub',
        'why-title': 'whyTitle',
        'feat-factory-title': 'featFactory',
        'feat-factory-desc': 'featFactoryDesc',
        'feat-oem-title': 'featOEM',
        'feat-oem-desc': 'featOEMDesc',
        'feat-bt-title': 'featBT',
        'feat-bt-desc': 'featBTDesc',
        'feat-ai-title': 'featAI',
        'feat-ai-desc': 'featAIDesc',
        'feat-comfort-title': 'featComfort',
        'feat-comfort-desc': 'featComfortDesc',
        'feat-enc-title': 'featENC',
        'feat-enc-desc': 'featENCDesc',
        'catalog-sub': 'catalogSub',
        'catalog-title': 'catalogTitle',
        'catalog-note': 'catalogNote',
        'specs-sub': 'specsSub',
        'specs-title': 'specsTitle',
        'quote-sub': 'quoteSub',
        'quote-title': 'quoteTitle',
        'quote-lead': 'quoteLead',
        'contact-email-label': 'email',
        'contact-whatsapp-label': 'whatsapp',
        'contact-location-label': 'location',
        'footer-links-title': 'footerLinks',
        'footer-contact-title': 'footerContact',
        'footer-brand-desc': 'footerBrand'
    };

    for (const [id, key] of Object.entries(map)) {
        const el = document.getElementById(id);
        if (el) el.textContent = t(key);
    }

    // Update page title and meta description
    document.title = `${t('heroTitle')} | Webuds`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('heroLead'));

    // Update footer links
    const footerProducts = document.getElementById('footer-link-products');
    const footerSpecs = document.getElementById('footer-link-specs');
    const footerContact = document.getElementById('footer-link-contact');
    const footerWhy = document.getElementById('footer-link-why');
    if (footerProducts) footerProducts.textContent = t('navProducts');
    if (footerSpecs) footerSpecs.textContent = t('navSpecs');
    if (footerContact) footerContact.textContent = t('navContact');
    if (footerWhy) footerWhy.textContent = t('navWhyUs');

    // Update WhatsApp float aria-label
    const waFloat = document.querySelector('.whatsapp-float');
    if (waFloat) waFloat.setAttribute('aria-label', 'Chat on WhatsApp');
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map((p, idx) => {
        const defaultColor = p.colors[0];
        return `
        <article class="product-card product-card-horizontal" id="${p.id}" data-product-index="${idx}">
            <div class="product-gallery">
                <div class="gallery-main">
                    <img src="images/${defaultColor.image}" alt="${p.name} — ${defaultColor.name}" loading="lazy">
                </div>
                <div class="gallery-thumbs">
                    ${p.colors.map((c, cidx) => `
                        <button class="gallery-thumb ${cidx === 0 ? 'active' : ''}"
                                data-image="images/${c.image}"
                                data-color="${c.name}"
                                aria-label="${c.name}">
                            <img src="images/${c.image}" alt="${c.name}" loading="lazy">
                        </button>
                    `).join('')}
                </div>
            </div>
            <div class="product-body">
                <div class="product-header">
                    <h3 class="product-title">${p.name}</h3>
                    <span class="product-tag">${p.tag}</span>
                </div>
                <p class="product-subtitle">${p.type} · ${p.bt}</p>
                <ul class="product-meta">
                    <li><span>Playtime</span><strong>${p.playtime}</strong></li>
                    <li><span>Total battery</span><strong>${p.caseBatt} case</strong></li>
                    <li><span>Waterproof</span><strong>${p.waterproof}</strong></li>
                    <li><span>Charging</span><strong>${p.charge}</strong></li>
                </ul>
                <div class="product-colors" aria-label="${t('colorLabel')}">
                    <span class="color-label">${t('colorLabel')}:</span>
                    ${p.colors.map(c => `
                        <span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>
                    `).join('')}
                </div>
                <ul class="product-highlights">
                    ${p.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
                <a href="#contact" class="btn btn-primary">${t('inquireNow')}</a>
            </div>
        </article>
    `}).join('');

    // Bind gallery thumb clicks
    grid.querySelectorAll('.gallery-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.product-card');
            const mainImg = card.querySelector('.gallery-main img');
            mainImg.src = btn.dataset.image;
            mainImg.alt = `${card.querySelector('.product-title').textContent} — ${btn.dataset.color}`;
            card.querySelectorAll('.gallery-thumb').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function renderSpecTable() {
    const tbody = document.getElementById('spec-table-body');
    if (!tbody) return;

    const labels = {
        model: 'Model',
        type: 'Type',
        bt: 'Bluetooth',
        earBatt: 'Earphone Battery',
        playtime: 'Playtime',
        caseBatt: 'Case Battery',
        recharges: 'Total Recharges',
        waterproof: 'Waterproof',
        price: ''
    };

    // Update table headers
    const ths = document.querySelectorAll('.spec-table thead th');
    const thKeys = ['model', 'type', 'bt', 'earBatt', 'playtime', 'caseBatt', 'recharges', 'waterproof', 'price'];
    ths.forEach((th, i) => {
        if (thKeys[i]) th.textContent = labels[thKeys[i]] || '';
    });

    tbody.innerHTML = products.map(p => `
        <tr>
            <td><strong>${p.series}</strong></td>
            <td>${p.type}</td>
            <td>${p.bt}</td>
            <td>${p.earBatt}</td>
            <td>${p.playtime}</td>
            <td>${p.caseBatt}</td>
            <td>${p.recharges}</td>
            <td>${p.waterproof}</td>
            <td></td>
        </tr>
    `).join('');
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function updateYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}
