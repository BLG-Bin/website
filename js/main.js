let currentLang = localStorage.getItem('ows-lang') || 'en';

document.documentElement.lang = currentLang;

document.addEventListener('DOMContentLoaded', () => {
    initLangSwitcher();
    renderProducts();
    renderSpecTable();
    initMobileMenu();
    initQuoteForm();
    updateYear();
    applyTranslations();
});

function initLangSwitcher() {
    const switcher = document.getElementById('lang-switcher');
    if (!switcher) return;

    switcher.value = currentLang;
    switcher.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('ows-lang', currentLang);
        document.documentElement.lang = currentLang;
        renderProducts();
        renderSpecTable();
        applyTranslations();
    });
}

function t(key) {
    return translations[currentLang][key] || translations.en[key] || key;
}

function applyTranslations() {
    const map = {
        'nav-products': 'navProducts',
        'nav-why-us': 'navWhyUs',
        'nav-specs': 'navSpecs',
        'nav-quote': 'navQuote',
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

    // Form labels and placeholders
    const formMappings = [
        { selector: 'label[for="name"]', key: 'formName' },
        { selector: 'input#name', key: 'formName', attr: 'placeholder' },
        { selector: 'label[for="email"]', key: 'formEmail' },
        { selector: 'input#email', key: 'formEmail', attr: 'placeholder' },
        { selector: 'label[for="company"]', key: 'formCompany' },
        { selector: 'input#company', key: 'formCompany', attr: 'placeholder' },
        { selector: 'label[for="phone"]', key: 'formPhone' },
        { selector: 'input#phone', key: 'formPhone', attr: 'placeholder' },
        { selector: 'label[for="interest"]', key: 'formInterest' },
        { selector: 'label[for="quantity"]', key: 'formQuantity' },
        { selector: 'input#quantity', key: 'formQtyPlaceholder', attr: 'placeholder' },
        { selector: 'label[for="message"]', key: 'formMessage' },
        { selector: 'textarea#message', key: 'formMsgPlaceholder', attr: 'placeholder' },
        { selector: 'button[type="submit"]', key: 'sendInquiry' },
        { selector: '.form-note', key: 'formPrivacy' }
    ];

    for (const m of formMappings) {
        const el = document.querySelector(m.selector);
        if (!el) continue;
        if (m.attr) {
            el.setAttribute(m.attr, t(m.key));
        } else {
            el.textContent = t(m.key);
        }
    }

    // Form select options
    const select = document.getElementById('interest');
    if (select) {
        select.options[0].text = t('formSelectModel');
        select.options[1].text = `C5 Series — USD 169/${currentLang === 'zh' ? '套' : 'set'}`;
        select.options[2].text = `C6 Series — USD 149/${currentLang === 'zh' ? '套' : 'set'}`;
        select.options[3].text = `Open1 Series — USD 89/${currentLang === 'zh' ? '套' : 'set'}`;
        select.options[4].text = t('formMixed');
    }

    // Update page title and meta description
    document.title = `${t('heroTitle')} | OWS Audio Factory`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('heroLead'));

    // Update footer links
    const footerProducts = document.getElementById('footer-link-products');
    const footerSpecs = document.getElementById('footer-link-specs');
    const footerQuote = document.getElementById('footer-link-quote');
    const footerWhy = document.getElementById('footer-link-why');
    if (footerProducts) footerProducts.textContent = t('navProducts');
    if (footerSpecs) footerSpecs.textContent = t('navSpecs');
    if (footerQuote) footerQuote.textContent = t('navQuote');
    if (footerWhy) footerWhy.textContent = t('navWhyUs');

    // Update WhatsApp float aria-label
    const waFloat = document.querySelector('.whatsapp-float');
    if (waFloat) waFloat.setAttribute('aria-label', currentLang === 'zh' ? '在 WhatsApp 上聊天' : 'Chat on WhatsApp');
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map((p, idx) => {
        const defaultColor = p.colors[0];
        return `
        <article class="product-card" id="${p.id}" data-product-index="${idx}">
            <div class="product-gallery">
                <div class="gallery-main">
                    <img src="images/${defaultColor.image}" alt="${p.name} — ${currentLang === 'zh' ? defaultColor.nameZh : defaultColor.nameEn}" loading="lazy">
                </div>
                <div class="gallery-thumbs">
                    ${p.colors.map((c, cidx) => `
                        <button class="gallery-thumb ${cidx === 0 ? 'active' : ''}" 
                                data-image="images/${c.image}" 
                                data-color="${currentLang === 'zh' ? c.nameZh : c.nameEn}"
                                aria-label="${currentLang === 'zh' ? c.nameZh : c.nameEn}">
                            <img src="images/${c.image}" alt="${currentLang === 'zh' ? c.nameZh : c.nameEn}" loading="lazy">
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
                <div class="product-price">
                    USD ${p.price}
                    <small>${currentLang === 'zh' ? p.priceNoteZh : p.priceNoteEn}</small>
                </div>
                <ul class="product-meta">
                    <li><span>${currentLang === 'zh' ? '续航' : 'Playtime'}</span><strong>${p.playtime}</strong></li>
                    <li><span>${currentLang === 'zh' ? '总电池' : 'Total battery'}</span><strong>${p.caseBatt} case</strong></li>
                    <li><span>${currentLang === 'zh' ? '防水' : 'Waterproof'}</span><strong>${p.waterproof}</strong></li>
                    <li><span>${currentLang === 'zh' ? '充电' : 'Charging'}</span><strong>${p.charge}</strong></li>
                </ul>
                <div class="product-colors" aria-label="${t('colorLabel')}">
                    <span class="color-label">${t('colorLabel')}:</span>
                    ${p.colors.map(c => `
                        <span class="color-dot" style="background:${c.hex}" title="${currentLang === 'zh' ? c.nameZh : c.nameEn}"></span>
                    `).join('')}
                </div>
                <ul class="product-highlights">
                    ${(currentLang === 'zh' ? p.highlightsZh : p.highlightsEn).map(h => `<li>${h}</li>`).join('')}
                </ul>
                <a href="#quote" class="btn btn-primary">${t('inquireNow')}</a>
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
        model: currentLang === 'zh' ? '型号' : 'Model',
        type: currentLang === 'zh' ? '类型' : 'Type',
        bt: currentLang === 'zh' ? '蓝牙' : 'Bluetooth',
        earBatt: currentLang === 'zh' ? '耳机电池' : 'Earphone Battery',
        playtime: currentLang === 'zh' ? '续航' : 'Playtime',
        caseBatt: currentLang === 'zh' ? '充电仓电池' : 'Case Battery',
        recharges: currentLang === 'zh' ? '充电次数' : 'Total Recharges',
        waterproof: currentLang === 'zh' ? '防水' : 'Waterproof',
        price: currentLang === 'zh' ? '出厂价' : 'Ex-Factory Price'
    };

    // Update table headers
    const ths = document.querySelectorAll('.spec-table thead th');
    const thKeys = ['model', 'type', 'bt', 'earBatt', 'playtime', 'caseBatt', 'recharges', 'waterproof', 'price'];
    ths.forEach((th, i) => {
        if (thKeys[i]) th.textContent = labels[thKeys[i]];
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
            <td><strong>USD ${p.price}</strong></td>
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

function initQuoteForm() {
    const form = document.getElementById('quote-form');
    if (!form) return;

    form.addEventListener('submit', e => {
        const email = form.querySelector('#email').value;
        const interest = form.querySelector('#interest').value;

        if (!email || !interest) {
            e.preventDefault();
            alert(currentLang === 'zh' ? '请填写所有必填项。' : 'Please fill in all required fields.');
            return;
        }

        if (form.action.includes('YOUR_FORM_ID')) {
            e.preventDefault();
            alert(currentLang === 'zh'
                ? '表单尚未连接。请在表单 action 中设置您的 Formspree 表单 ID。'
                : 'Form is not yet connected. Please set your Formspree form ID in the form action.');
        }
    });
}

function updateYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}
