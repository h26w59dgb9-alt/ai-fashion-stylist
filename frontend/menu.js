// ===== Данные меню =====
const menuItems = [
    { href: 'index.html', label: 'Главная' },
    { href: 'ai-assistant.html', label: 'ИИ-помощник по стилю' },
    { href: 'minimalism.html', label: 'Минимализм' },
    { href: 'grunge.html', label: 'Гранж' },
    { href: 'street.html', label: 'Уличный стиль' },
    { href: 'romantic.html', label: 'Романтичный' },
    { href: 'business.html', label: 'Деловой' },
    { href: 'gothic.html', label: 'Готика' },
    { href: 'classic.html', label: 'Классический' },
    { href: 'glam-rock.html', label: 'Глэм-рок' },
];

// ===== Подключение шрифта из Google Fonts =====
function injectFonts() {
    const head = document.head;

    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap';

    const styleLink = document.querySelector('link[href="style.css"]');
    if (styleLink) {
        head.insertBefore(fontLink, styleLink);
        head.insertBefore(preconnect2, fontLink);
        head.insertBefore(preconnect1, preconnect2);
    } else {
        head.append(preconnect1, preconnect2, fontLink);
    }
}


function injectHeader() {

    if (document.querySelector('.header')) return;

    const pageTitles = {
        'index.html': 'Стили одежды',
        'ai-assistant.html': 'ИИ-помощник',
        'minimalism.html': 'Минимализм',
        'grunge.html': 'Гранж',
        'street.html': 'Уличный стиль',
        'romantic.html': 'Романтичный',
        'business.html': 'Деловой',
        'gothic.html': 'Готика',
        'classic.html': 'Классический',
        'glam-rock.html': 'Глэм-рок',
    };
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const logoText = pageTitles[currentPage] || 'Стили одежды';

    // --- Header ---
    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
        <a href="index.html" class="logo">✦ ${logoText} ✦</a>
        <button class="menu-btn" id="menuBtn">
            <span class="menu-icon"></span>
            <span class="menu-icon"></span>
            <span class="menu-icon"></span>
        </button>
    `;

    // --- Overlay ---
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.id = 'overlay';

    // --- Sidebar ---
    const sidebar = document.createElement('nav');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';
    sidebar.innerHTML = '<ul class="menu-list" id="menuList"></ul>';

    // Вставляем в body.
    document.body.insertBefore(header, document.body.firstChild);
    document.body.appendChild(overlay);
    document.body.appendChild(sidebar);
}

// ===== Наполнение меню =====
function buildMenu() {
    const menuList = document.getElementById('menuList');
    if (!menuList) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    menuItems.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.href;
        a.textContent = item.label;
        if (item.href === currentPage) a.classList.add('active');
        li.appendChild(a);
        menuList.appendChild(li);
    });
}

// ===== Логика бургер-меню =====
function initMenuToggle() {
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    if (!menuBtn || !sidebar || !overlay) return;

    function closeMenu() {
        menuBtn.classList.remove('active');
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.menu-list a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// ===== Инициализация =====
injectFonts();
injectHeader();
buildMenu();
initMenuToggle();