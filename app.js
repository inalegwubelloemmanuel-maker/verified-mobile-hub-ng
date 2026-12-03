(function () {
    'use strict';

    var WA_NUMBER = '2347018710791';
    var BAG_KEY = 'vmh_inquiry_bag_v1';

    /* ---------------- Product catalogue ----------------
       The live catalogue is loaded from products.json (managed in admin.html).
       FALLBACK_PRODUCTS below is only a safety net, used if products.json
       cannot be fetched. It can be older than the live data.
       status: "In Stock" | "Preorder" | "OEM Part"
       inquiry: wording used in the WhatsApp message
    ---------------------------------------------------- */
    var FALLBACK_PRODUCTS = [
        {
            id: 'huawei-mate-x7-cooling-case',
            name: 'Huawei Mate X7 Micro Pump Liquid Cooling Case',
            cat: 'accessories', brand: 'huawei', series: 'Accessories',
            status: 'Preorder', inquiry: 'Preorder',
            specs: 'Active fluid-dynamic micro-pump thermal management. (Case only, device not included).',
            images: [{ src: 'asset/huawei-cooling-case.jpg', alt: 'Huawei Mate X7 Micro Pump Liquid Cooling Case' }],
            price: 165500,
            tags: 'huawei mate x7 micro pump liquid cooling case active fluid thermal management'
        },
        {
            id: 'samsung-galaxy-ultra',
            name: 'Samsung Galaxy Ultra Series',
            cat: 'flagships', brand: 'samsung', series: 'Flagship Devices',
            status: 'Preorder', inquiry: 'Preorder',
            specs: 'Integrated S-Pen, elite multi-lens camera systems, premium workspace durability. fairly used Capacity: 6GB + 128GB',
            condition: 'Fairly used (6GB + 128GB).',
            images: [
                { src: 'asset/samsung-ultra-front.jpg', alt: 'Samsung Galaxy Ultra series front and back profile' },
                { src: 'asset/samsung-ultra-side.jpg', alt: 'Samsung Galaxy Ultra series side angle view with S-Pen' }
            ],
            price: 350000,
            tags: 'samsung galaxy ultra series flagship smartphone spen pen mobile phone'
        },
        {
            id: 'premium-foldable-system',
            name: 'Next-Gen Premium Foldable System',
            cat: 'foldables', brand: 'huawei', series: 'Premium Imports',
            status: 'Preorder', inquiry: 'Preorder',
            specs: '2025 Huawei MateBook Fold ULTIMATE DESIGN harmonyOS 5 18-inch Mattepaper touchscreen Laptop OLED 1440Hz Folding Computer',
            images: [
                { src: 'asset/foldable-light.jpg', alt: 'Premium foldable screen layout horizontal light theme' },
                { src: 'asset/foldable-dark.jpg', alt: 'Premium foldable screen layout dark theme styling' }
            ],
            price: 6000000,
            tags: 'next-gen premium foldable system ultra thin dynamic flexible matrix screen panels display matrix huawei matebook fold laptop'
        },
        {
            id: 'google-pixel-watch',
            name: 'Google Pixel Smartwatch Series',
            cat: 'wearables', brand: 'google', series: 'Wearables',
            status: 'Preorder', inquiry: 'Preorder',
            specs: 'Google Pixel - Android Smartwatch with Fitbit Activity Heart Rate Monitoring Tracking watch LTE Wifi Watch.',
            images: [
                { src: 'asset/pixel-watch-side.jpg', alt: 'Google Pixel Watch isometric profile view' },
                { src: 'asset/pixel-watch-face.jpg', alt: 'Google Pixel Watch full circular face view' }
            ],
            price: 250000,
            tags: 'google pixel smartwatch series minimalist clean curved dome glass tracking sensors wrist watch'
        },
        {
            id: 'huawei-gt3-rear-cover',
            name: 'Huawei Watch GT3 (46mm) Rear Cover Assembly',
            cat: 'parts', brand: 'huawei', series: 'Engineering Parts',
            status: 'OEM Part', inquiry: 'Parts order',
            model: 'GT3 46MM JPT-B29',
            specs: 'Original Disassembly Rear Cover Assembly Component for Huawei Watch GT3 46MM JPT-B29 replace Parts.',
            condition: 'Original disassembly component (OEM).',
            images: [
                { src: 'asset/gt3-cover-internal.jpg', alt: 'Huawei Watch GT3 rear cover internal circuitry components' },
                { src: 'asset/gt3-cover-layers.jpg', alt: 'Huawei Watch GT3 multiple external casing layers' },
                { src: 'asset/gt3-cover-housing.jpg', alt: 'Huawei Watch GT3 fully assembled component view on wristband housing' }
            ],
            price: 85000,
            tags: 'huawei watch gt3 46mm rear cover assembly component elements jpt-b29 repair diagnostics parts hardware maintenance oem spare'
        },
        {
            id: 'colmi-p71',
            name: 'COLMI P71 Smartwatch (Voice Calling Smartwatch)',
            cat: 'wearables', brand: 'colmi', series: 'Wearables',
            status: 'Preorder', inquiry: 'Preorder',
            specs: 'COLMI P71 Voice Calling Smartwatch Health Monitoring IP68 Waterproof Smart Notifications Voice Assistant Smart Watch Men and women',
            images: [{ src: 'asset/colmi-p71-watch.jpg', alt: 'COLMI P71 Smartwatch view' }],
            price: 40000,
            tags: 'colmi p71 smartwatch smart watch bluetooth voice calling fitness tracking health monitoring'
        },
        {
            id: 'huawei-band4-strap',
            name: 'Premium Silicone Replacement Sport Strap Black for Huawei Band 4',
            cat: 'accessories', brand: 'huawei', series: 'Accessories',
            status: 'In Stock', inquiry: 'Order',
            specs: 'Ergonomic breathable lightweight Black Silicon track design with an industrial reinforced buckle for Huawei Band 4.',
            images: [{ src: 'asset/replacement-sport-strap.jpg', alt: 'Premium matte black replacement sport strap buckle closure' }],
            price: 7500,
            tags: 'premium replacement silicone sport strap band belt fitness watch tracker accessory huawei band 4'
        },
        {
            id: 'xiaomi-smart-glasses',
            name: 'Xiaomi Smart Audio & AI Eyewear Glasses',
            cat: 'accessories', brand: 'xiaomi', series: 'Accessories',
            status: 'Preorder', inquiry: 'Preorder',
            specs: 'Xiaomi 4k camera Glasses 800MP Multifunctional Photochromic Smart Glasses Bluetooth calling Photo video Music Translation',
            images: [{ src: 'asset/smart-audio-glasses.jpg', alt: 'Sleek black smart audio glasses profile' }],
            price: 65000,
            tags: 'xiaomi smart audio ai eyewear glasses sunglasses lenses ambient voice tech lifestyle wearable'
        },
        {
            id: 'redmi-a5',
            name: 'Redmi A5',
            cat: 'flagships', brand: 'xiaomi', series: 'Redmi Series',
            status: 'In Stock', inquiry: 'Order',
            specs: 'Reliable daily performance, large responsive display matrix, and robust battery efficiency with 5,200mAh battery.',
            images: [{ src: 'asset/redmi-a5.jpg', alt: 'Redmi A5 Sleek Profile View' }],
            variants: [
                { label: '4GB + 64GB', price: 104100 },
                { label: '4GB + 128GB', price: 113700 }
            ],
            tags: 'xiaomi redmi a5 smartphone budget mobile phone preorder'
        },
        {
            id: 'redmi-a7',
            name: 'Redmi A7 / A7 Pro',
            cat: 'flagships', brand: 'xiaomi', series: 'Redmi Series',
            status: 'In Stock', inquiry: 'Order',
            specs: 'Upgraded processing profiles, crisp multi-lens camera systems, and enhanced multi-tasking capacity.',
            images: [{ src: 'asset/redmi-a7-pro.jpg', alt: 'Redmi A7 Pro Premium Variant Display' }],
            variants: [
                { label: 'A7 (3GB + 64GB)', price: 126300 },
                { label: 'A7 Pro (4GB + 64GB)', price: 133900 },
                { label: 'A7 Pro (4GB + 128GB)', price: 152900 }
            ],
            tags: 'xiaomi redmi a7 a7pro pro smartphone mobile phone preorder'
        },
        {
            id: 'redmi-15c',
            name: 'Redmi 15C',
            cat: 'flagships', brand: 'xiaomi', series: 'Redmi Series',
            status: 'In Stock', inquiry: 'Order',
            specs: 'Massive storage capacity variations, optimized system configurations, and long-lasting cell lifecycle power.',
            images: [{ src: 'asset/redmi-15c.jpg', alt: 'Redmi 15C High Durability Casing View' }],
            variants: [
                { label: '4GB + 128GB', price: 189500 },
                { label: '6GB + 128GB', price: 230600 },
                { label: '8GB + 256GB', price: 250900 }
            ],
            tags: 'xiaomi redmi 15c smartphone battery life high storage device preorder'
        },
        {
            id: 'redmi-note-15',
            name: 'Redmi Note 15',
            cat: 'flagships', brand: 'xiaomi', series: 'Redmi Note Series',
            status: 'In Stock', inquiry: 'Order',
            specs: 'High-tier crisp refresh rate displays, professional-grade processing chips, and sleek thin structural chassis design.',
            images: [{ src: 'asset/redmi-note-15.jpg', alt: 'Redmi Note 15 Premium Display Profile' }],
            variants: [
                { label: '6GB + 128GB', price: 320900 },
                { label: '8GB + 256GB', price: 359500 }
            ],
            tags: 'xiaomi redmi note 15 high performance smartphone mobile phone preorder'
        },
        {
            id: 'redmi-note-15-pro',
            name: 'Redmi Note 15 Pro / Pro+ 5G',
            cat: 'flagships', brand: 'xiaomi', series: 'Redmi Note Series Elite',
            status: 'In Stock', inquiry: 'Order',
            specs: 'The ultimate performance tier. Elite camera setups, blistering 5G modem configurations, massive RAM execution capabilities.',
            images: [
                { src: 'asset/redmi-note-15-pro.jpg', alt: 'Redmi Note 15 Pro Variant Camera Setup' },
                { src: 'asset/redmi-note-15-pro-5g.jpg', alt: 'Redmi Note 15 Pro Plus 5G Ultra Speed Model' }
            ],
            variants: [
                { label: 'Pro (8GB + 256GB)', price: 462500 },
                { label: 'Pro (12GB + 512GB)', price: 541900 },
                { label: 'Pro+ 5G (8GB + 256GB)', price: 660900 },
                { label: 'Pro+ 5G (12GB + 512GB)', price: 738200 }
            ],
            tags: 'xiaomi redmi note 15 pro plus 5g elite smartphone premium speed flagship preorder'
        }
    ];
    var PRODUCTS = [];

    var CAT_LABELS = {
        all: 'All Products', flagships: 'Flagship Phones', foldables: 'Foldables', wearables: 'Wearables',
        accessories: 'Accessories', parts: 'OEM Spare Parts'
    };
    var BRAND_LABELS = {
        apple: 'Apple', samsung: 'Samsung', huawei: 'Huawei', xiaomi: 'Redmi/Xiaomi',
        nokia: 'Nokia/HMD', google: 'Google Pixel', oraimo: 'Oraimo'
    };

    /* ---------------- Helpers ---------------- */
    function $(sel, root) { return (root || document).querySelector(sel); }
    function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
    function naira(n) { return '₦' + Number(n).toLocaleString('en-NG'); }
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function waLink(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
    function byId(id) {
        for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) return PRODUCTS[i]; }
        return null;
    }
    function minPrice(p) {
        if (!p.variants) return p.price;
        return Math.min.apply(null, p.variants.map(function (v) { return v.price; }));
    }
    var NO_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#f5f5f5"/><text x="200" y="205" font-family="Arial" font-size="18" text-anchor="middle" fill="#9ca3af">No image</text></svg>');
    function imgOf(p, i) {
        var im = p.images && p.images[i || 0];
        return im && im.src ? im : { src: NO_IMG, alt: p.name };
    }
    function statusClass(s) { return s === 'In Stock' ? 'badge--stock' : s === 'OEM Part' ? 'badge--oem' : 'badge--pre'; }

    function productMessage(p, variant) {
        var price = variant ? variant.price : (p.variants ? minPrice(p) : p.price);
        var lines = [
            'Hello Verified Mobile Hub Ng, I want to place an order.',
            '',
            'Inquiry type: ' + p.inquiry + ' (' + p.status + ')',
            'Product: ' + p.name + (variant ? ' - ' + variant.label : ''),
            'Price: ' + naira(price)
        ];
        if (p.variants && !variant) {
            lines.push('Variants: ' + p.variants.map(function (v) { return v.label + ' ' + naira(v.price); }).join('; '));
        }
        lines.push('', 'Please confirm availability and delivery/pickup options.');
        return lines.join('\n');
    }

    function track(name, params) {
        if (typeof window.gtag === 'function') { window.gtag('event', name, params || {}); }
    }

    /* ---------------- Grid ---------------- */
    var state = { cat: 'all', brand: 'all', q: '' };
    var grid = $('#productGrid');

    function matches(p) {
        if (state.cat !== 'all' && p.cat !== state.cat) return false;
        if (state.brand !== 'all' && p.brand !== state.brand) return false;
        if (state.q) {
            var hay = (p.name + ' ' + p.specs + ' ' + p.tags + ' ' + p.series + ' ' + (p.model || '') + ' ' + (CAT_LABELS[p.cat] || '') +
                (p.variants ? ' ' + p.variants.map(function (v) { return v.label; }).join(' ') : '')).toLowerCase();
            var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
            for (var i = 0; i < words.length; i++) { if (hay.indexOf(words[i]) === -1) return false; }
        }
        return true;
    }

    function cardHTML(p) {
        var img = imgOf(p, 0);
        var priceHTML = p.variants
            ? '<span class="card__from">From</span> ' + naira(minPrice(p))
            : naira(p.price);
        var sub = p.variants ? '<span class="card__sub">' + p.variants.length + ' variants</span>' : '<span class="card__sub">' + esc(p.series) + '</span>';
        return '' +
            '<article class="card" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="View details: ' + esc(p.name) + '">' +
                '<div class="card__media">' +
                    '<span class="badge ' + statusClass(p.status) + '">' + esc(p.status) + '</span>' +
                    '<img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '" loading="lazy" width="400" height="400">' +
                '</div>' +
                '<div class="card__body">' +
                    '<h3 class="card__title">' + esc(p.name) + '</h3>' +
                    '<div class="card__price">' + priceHTML + '</div>' +
                    sub +
                    '<div class="card__actions">' +
                        '<a class="btn btn--orange btn--sm" data-action="wa" href="' + waLink(productMessage(p)) + '" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>' +
                        '<button class="btn btn--icon" type="button" data-action="bag" aria-label="Add ' + esc(p.name) + ' to Inquiry Bag" title="Add to Inquiry Bag">' +
                            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M12 11v5M9.5 13.5h5"/></svg>' +
                        '</button>' +
                    '</div>' +
                '</div>' +
            '</article>';
    }

    function render() {
        var list = PRODUCTS.filter(matches);
        grid.innerHTML = list.map(cardHTML).join('');
        $('#resultCount').textContent = list.length + (list.length === 1 ? ' item' : ' items');
        var title = CAT_LABELS[state.cat] || 'All Products';
        if (state.brand !== 'all') title += ' · ' + BRAND_LABELS[state.brand];
        $('#catalogTitle').textContent = state.q ? 'Results for "' + state.q + '"' : title;
        var empty = $('#emptyState');
        empty.hidden = list.length > 0;
        if (!list.length) {
            var want = [state.q, state.brand !== 'all' ? BRAND_LABELS[state.brand] : '', state.cat !== 'all' ? CAT_LABELS[state.cat] : '']
                .filter(Boolean).join(' / ');
            $('#emptyWa').href = waLink('Hello Verified Mobile Hub Ng, I am looking for: ' + (want || 'a product') + '. Can you source it for me?');
        }
    }

    grid.addEventListener('click', function (e) {
        var card = e.target.closest('.card');
        if (!card) return;
        var p = byId(card.getAttribute('data-id'));
        var action = e.target.closest('[data-action]');
        if (action && action.getAttribute('data-action') === 'wa') {
            track('whatsapp_order', { item_name: p.name, location: 'card' });
            return; // follow link
        }
        if (action && action.getAttribute('data-action') === 'bag') {
            if (p.variants) { openModal(p); toast('Choose a variant to add to your bag'); return; }
            addToBag(p, null);
            return;
        }
        openModal(p);
    });
    grid.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) {
            e.preventDefault();
            openModal(byId(e.target.getAttribute('data-id')));
        }
    });

    /* ---------------- Filters ---------------- */
    function setActive(container, el) {
        $all('.is-active', container).forEach(function (b) { b.classList.remove('is-active'); });
        el.classList.add('is-active');
    }
    function setCategory(cat) {
        var pill = $('#categoryPills [data-cat="' + cat + '"]');
        if (pill) setActive($('#categoryPills'), pill);
        state.cat = cat;
        render();
    }

    $('#categoryPills').addEventListener('click', function (e) {
        var b = e.target.closest('.pill');
        if (!b) return;
        var cat = b.getAttribute('data-cat');
        if (cat === 'repairs') {
            setActive($('#categoryPills'), b);
            $('#repairs').scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }
        setCategory(cat);
        $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#brandChips').addEventListener('click', function (e) {
        var b = e.target.closest('.chip');
        if (!b) return;
        setActive($('#brandChips'), b);
        state.brand = b.getAttribute('data-brand');
        render();
    });

    $all('[data-jump]').forEach(function (a) {
        a.addEventListener('click', function () { setCategory(a.getAttribute('data-jump')); });
    });

    var searchTimer;
    $('#searchInput').addEventListener('input', function (e) {
        clearTimeout(searchTimer);
        var v = e.target.value.trim();
        searchTimer = setTimeout(function () {
            state.q = v;
            render();
        }, 120);
    });
    $('#searchInput').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            state.q = e.target.value.trim();
            render();
            $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    /* ---------------- Modal ---------------- */
    var overlay = $('#modalOverlay');
    var modal = $('#productModal');
    var drawer = $('#bagDrawer');
    var lastFocus = null;

    function lockScroll(on) { document.body.classList.toggle('no-scroll', on); }

    function openModal(p) {
        lastFocus = document.activeElement;
        var selected = p.variants ? p.variants[0] : null;
        var thumbs = p.images.length > 1
            ? '<div class="gallery__thumbs">' + p.images.map(function (im, i) {
                return '<button type="button" class="thumb' + (i === 0 ? ' is-active' : '') + '" data-src="' + esc(im.src) + '" data-alt="' + esc(im.alt) + '"><img src="' + esc(im.src) + '" alt="" loading="lazy"></button>';
            }).join('') + '</div>'
            : '';
        var variantsHTML = p.variants
            ? '<fieldset class="variants"><legend>Choose variant</legend>' + p.variants.map(function (v, i) {
                return '<label class="variant"><input type="radio" name="variant" value="' + i + '"' + (i === 0 ? ' checked' : '') + '>' +
                    '<span>' + esc(v.label) + '</span><strong>' + naira(v.price) + '</strong></label>';
            }).join('') + '</fieldset>'
            : '';
        var condition = p.condition || (p.status === 'Preorder'
            ? 'Preorder item, sourced on request. Condition, warranty and arrival time are confirmed with you on WhatsApp before payment.'
            : 'Condition and warranty details are confirmed with you on WhatsApp before payment.');

        $('#modalBody').innerHTML = '' +
            '<div class="gallery">' +
                '<div class="gallery__main"><img id="galleryMain" src="' + esc(imgOf(p, 0).src) + '" alt="' + esc(imgOf(p, 0).alt) + '"></div>' +
                thumbs +
            '</div>' +
            '<div class="detail">' +
                '<div class="detail__meta"><span class="badge ' + statusClass(p.status) + '">' + esc(p.status) + '</span><span class="detail__series">' + esc(p.series) + '</span></div>' +
                '<h2 id="modalTitle">' + esc(p.name) + '</h2>' +
                '<div class="detail__price" id="modalPrice">' + naira(selected ? selected.price : p.price) + '</div>' +
                variantsHTML +
                '<div class="detail__actions">' +
                    '<a class="btn btn--orange btn--block" id="modalWa" href="#" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>' +
                    '<button class="btn btn--outline btn--block" type="button" id="modalBag">Add to Inquiry Bag</button>' +
                '</div>' +
                '<div class="detail__section"><h3>Specifications</h3>' +
                    (p.model ? '<p><strong>Model: ' + esc(p.model) + '.</strong></p>' : '') +
                    '<p>' + esc(p.specs) + '</p></div>' +
                '<div class="detail__section"><h3>Condition &amp; Warranty</h3><p>' + esc(condition) + '</p></div>' +
                '<div class="detail__section"><h3>Delivery &amp; Pickup</h3><ul class="ticks">' +
                    '<li><strong>Walk-in pickup:</strong> Shop 19, Cappador\'s Centre, Banex Plaza, Wuse 2, Abuja</li>' +
                    '<li><strong>Nationwide delivery:</strong> fee and timeline confirmed on WhatsApp</li>' +
                '</ul></div>' +
            '</div>';

        function currentVariant() {
            if (!p.variants) return null;
            var r = $('input[name="variant"]:checked', modal);
            return p.variants[r ? Number(r.value) : 0];
        }
        function syncModal() {
            var v = currentVariant();
            $('#modalPrice').textContent = naira(v ? v.price : p.price);
            $('#modalWa').href = waLink(productMessage(p, v));
        }
        syncModal();

        $all('input[name="variant"]', modal).forEach(function (r) { r.addEventListener('change', syncModal); });
        $all('.thumb', modal).forEach(function (t) {
            t.addEventListener('click', function () {
                $all('.thumb', modal).forEach(function (x) { x.classList.remove('is-active'); });
                t.classList.add('is-active');
                var main = $('#galleryMain');
                main.src = t.getAttribute('data-src');
                main.alt = t.getAttribute('data-alt');
            });
        });
        $('#modalWa').addEventListener('click', function () {
            var v = currentVariant();
            track('whatsapp_order', { item_name: p.name, item_variant: v ? v.label : '', location: 'modal' });
        });
        $('#modalBag').addEventListener('click', function () { addToBag(p, currentVariant()); });

        overlay.hidden = false;
        modal.hidden = false;
        lockScroll(true);
        modal.scrollTop = 0;
        $('.icon-close', modal).focus();
        track('view_item', { item_name: p.name });
    }

    function closeAll() {
        modal.hidden = true;
        drawer.hidden = true;
        overlay.hidden = true;
        lockScroll(false);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    overlay.addEventListener('click', closeAll);
    $all('[data-close]').forEach(function (b) { b.addEventListener('click', closeAll); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && (!modal.hidden || !drawer.hidden)) closeAll();
    });

    /* ---------------- Inquiry bag ---------------- */
    var bag = [];
    try { bag = JSON.parse(localStorage.getItem(BAG_KEY)) || []; } catch (err) { bag = []; }
    // Stale bag entries (products removed or changed in admin) are dropped
    // once products.json has loaded - see pruneBag() below.
    function pruneBag() {
        bag = bag.filter(function (it) {
            var p = byId(it.id);
            if (!p || !(it.qty > 0)) return false;
            if (p.variants) return p.variants[it.v] !== undefined;
            return it.v === null;
        });
        saveBag();
    }

    function saveBag() {
        try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (err) { /* storage unavailable */ }
    }
    function lineInfo(it) {
        var p = byId(it.id);
        var v = p.variants ? p.variants[it.v] : null;
        return { p: p, v: v, price: v ? v.price : p.price };
    }

    function addToBag(p, variant) {
        var vIndex = variant ? p.variants.indexOf(variant) : null;
        var existing = bag.filter(function (it) { return it.id === p.id && it.v === vIndex; })[0];
        if (existing) existing.qty += 1;
        else bag.push({ id: p.id, v: vIndex, qty: 1 });
        saveBag();
        renderBag();
        toast('Added to Inquiry Bag: ' + p.name + (variant ? ' (' + variant.label + ')' : ''));
        track('add_to_cart', { item_name: p.name, item_variant: variant ? variant.label : '' });
        var btn = $('#bagOpen');
        btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    }

    function renderBag() {
        var count = bag.reduce(function (s, it) { return s + it.qty; }, 0);
        $('#bagCount').textContent = count;
        $('#bagCount').classList.toggle('is-empty', count === 0);
        var itemsEl = $('#bagItems');
        if (!bag.length) {
            itemsEl.innerHTML = '<div class="drawer__empty"><p><strong>Your Inquiry Bag is empty.</strong></p><p>Add products, then send the full list to us on WhatsApp in one message.</p></div>';
            $('#bagFoot').hidden = true;
            return;
        }
        $('#bagFoot').hidden = false;
        var total = 0;
        itemsEl.innerHTML = bag.map(function (it, i) {
            var L = lineInfo(it);
            total += L.price * it.qty;
            return '' +
                '<div class="line">' +
                    '<img src="' + esc(imgOf(L.p, 0).src) + '" alt="" loading="lazy">' +
                    '<div class="line__info">' +
                        '<p class="line__name">' + esc(L.p.name) + '</p>' +
                        (L.v ? '<p class="line__var">' + esc(L.v.label) + '</p>' : '') +
                        '<p class="line__price">' + naira(L.price) + ' <span class="line__status">· ' + esc(L.p.status) + '</span></p>' +
                        '<div class="qty">' +
                            '<button type="button" data-qty="-1" data-i="' + i + '" aria-label="Decrease quantity">−</button>' +
                            '<span>' + it.qty + '</span>' +
                            '<button type="button" data-qty="1" data-i="' + i + '" aria-label="Increase quantity">+</button>' +
                        '</div>' +
                    '</div>' +
                    '<button class="line__remove" type="button" data-remove="' + i + '" aria-label="Remove item">Remove</button>' +
                '</div>';
        }).join('');
        $('#bagTotal').textContent = naira(total);
        $('#bagSend').href = waLink(bagMessage(total));
    }

    function bagMessage(total) {
        var lines = ['Hello Verified Mobile Hub Ng, I would like to order the following items:', ''];
        bag.forEach(function (it, i) {
            var L = lineInfo(it);
            lines.push((i + 1) + '. ' + L.p.name + (L.v ? ' - ' + L.v.label : '') +
                ' | Qty: ' + it.qty + ' | ' + naira(L.price) + ' each | ' + L.p.inquiry + ' (' + L.p.status + ')');
        });
        lines.push('', 'Estimated total: ' + naira(total), '', 'Please confirm availability and delivery/pickup options.');
        return lines.join('\n');
    }

    $('#bagItems').addEventListener('click', function (e) {
        var q = e.target.closest('[data-qty]');
        var r = e.target.closest('[data-remove]');
        if (q) {
            var i = Number(q.getAttribute('data-i'));
            bag[i].qty += Number(q.getAttribute('data-qty'));
            if (bag[i].qty <= 0) bag.splice(i, 1);
        } else if (r) {
            bag.splice(Number(r.getAttribute('data-remove')), 1);
        } else { return; }
        saveBag();
        renderBag();
    });
    $('#bagClear').addEventListener('click', function () { bag = []; saveBag(); renderBag(); });
    $('#bagSend').addEventListener('click', function () {
        track('whatsapp_bag_order', { items: bag.length });
    });

    $('#bagOpen').addEventListener('click', function () {
        lastFocus = document.activeElement;
        modal.hidden = true;
        overlay.hidden = false;
        drawer.hidden = false;
        lockScroll(true);
        $('.icon-close', drawer).focus();
    });

    /* ---------------- Repair form ---------------- */
    $('#repairForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var type = $('#rType').value;
        var brand = $('#rBrand').value;
        var model = $('#rModel').value.trim();
        var issue = $('#rIssue').value;
        var note = $('#rNote').value.trim();
        var err = $('#repairError');
        if (!brand || !model || !issue) { err.hidden = false; return; }
        err.hidden = true;
        var lines = [
            'Hello Verified Mobile Hub Ng, I would like a quote.',
            '',
            'Inquiry type: ' + type,
            'Phone: ' + brand + ' - ' + model,
            'Issue: ' + issue
        ];
        if (note) lines.push('Details: ' + note);
        track('whatsapp_repair_quote', { brand: brand, issue: issue });
        window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    });

    /* ---------------- Toast ---------------- */
    var toastTimer;
    function toast(msg) {
        var t = $('#toast');
        t.textContent = msg;
        t.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
    }

    /* ---------------- Load catalogue (products.json) ---------------- */
    function normalize(p) {
        return {
            id: String(p.id),
            name: String(p.name),
            cat: p.cat || 'accessories',
            brand: p.brand || '',
            series: p.series || '',
            status: p.status || 'In Stock',
            inquiry: p.inquiry || 'Order',
            model: p.model || '',
            specs: p.specs || '',
            condition: p.condition || '',
            images: Array.isArray(p.images) ? p.images.filter(function (im) { return im && im.src; }) : [],
            price: p.price,
            variants: Array.isArray(p.variants) && p.variants.length ? p.variants : undefined,
            tags: p.tags || ''
        };
    }
    function isValid(p) {
        if (!p || !p.id || !p.name) return false;
        if (Array.isArray(p.variants) && p.variants.length) return true;
        return typeof p.price === 'number' && p.price >= 0;
    }

    function loadProducts() {
        if (typeof fetch !== 'function') return Promise.resolve(FALLBACK_PRODUCTS);
        var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
        return fetch('products.json?v=' + Date.now(), { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function (data) {
                var list = Array.isArray(data) ? data : (data && data.products);
                if (!Array.isArray(list)) throw new Error('products.json is not a list');
                return list.filter(isValid);
            })
            .catch(function () { return FALLBACK_PRODUCTS; })
            .then(function (list) { if (timer) clearTimeout(timer); return list; });
    }

    grid.innerHTML = '<div class="empty" style="grid-column: 1 / -1"><p>Loading products...</p></div>';
    loadProducts().then(function (list) {
        PRODUCTS = list.filter(isValid).map(normalize);
        pruneBag();
        render();
        renderBag();
    });
})();
