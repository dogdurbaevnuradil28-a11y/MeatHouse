// Глобальные переменные
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentImageIndex = 0;

// Добавить пункты меню динамически с функциональностью
const menuItems = [
    { name: 'Рибай стейк', price: 500, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Сочный стейк рибай на гриле с травами.', category: 'steaks' },
    { name: 'Филе-миньон', price: 600, img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Нежный стейк филе-миньон с соусом.', category: 'steaks' },
    { name: 'Ти-бон', price: 550, img: 'https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Классический стейк ти-бон для двоих.', category: 'steaks' },
    { name: 'Картофель фри', price: 100, img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Хрустящий картофель фри с солью.', category: 'sides' },
    { name: 'Салат Цезарь', price: 150, img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Свежий салат с курицей и пармезаном.', category: 'salads' },
    { name: 'Вино красное', price: 200, img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Бутылка качественного красного вина.', category: 'drinks' },
    { name: 'Десерт тирамису', price: 120, img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Итальянский десерт с кофе и маскарпоне.', category: 'desserts' },
    { name: 'Кофе эспрессо', price: 80, img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', desc: 'Крепкий эспрессо из свежемолотых зерен.', category: 'drinks' }
];

const menuContainer = document.querySelector('.menu-items');

// Создание модального окна для деталей блюда
const modal = document.createElement('div');
modal.id = 'menu-modal';
modal.innerHTML = `
    <div class="modal-content">
        <span class="close-modal">&times;</span>
        <div class="modal-body"></div>
        <div class="modal-footer">
            <button id="add-to-cart">Добавить в корзину</button>
            <button id="close-modal-btn">Закрыть</button>
        </div>
    </div>
`;
document.body.appendChild(modal);

let currentItem = null;

menuItems.forEach((item, index) => {
    const menuItem = document.createElement('div');
    menuItem.classList.add('menu-item');
    menuItem.setAttribute('data-category', item.category);
    menuItem.innerHTML = `
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <p><strong>${item.price} сом</strong></p>
        <button class="view-details" data-index="${index}">Подробнее</button>
    `;
    menuContainer.appendChild(menuItem);
});

// Функция для отображения модального окна
function showModal(item) {
    currentItem = item;
    modal.querySelector('.modal-body').innerHTML = `
        <img src="${item.img}" alt="${item.name}" style="width: 100%; max-width: 400px; border-radius: 10px;">
        <h2>${item.name}</h2>
        <p>${item.desc}</p>
        <p><strong>Цена: ${item.price} сом</strong></p>
    `;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна
modal.querySelector('.close-modal').addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

document.getElementById('close-modal-btn').addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Добавление в корзину
document.getElementById('add-to-cart').addEventListener('click', () => {
    if (currentItem) {
        addToCart(currentItem);
        showNotification(`${currentItem.name} добавлен в корзину!`);
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Обработчики для кнопок "Подробнее"
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-details')) {
        const index = e.target.getAttribute('data-index');
        showModal(menuItems[index]);
    }
});

// Функции корзины
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCart();
    saveCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    saveCart();
}

function updateCart() {
    // Обновление счетчика корзины (добавим элемент в HTML)
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Плавная прокрутка к секции с улучшениями
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Учет фиксированного header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Эффект печатающегося текста для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

const titleElement = document.querySelector('#home h1');
if (titleElement) {
    const originalText = titleElement.textContent;
    titleElement.textContent = '';
    setTimeout(() => typeWriter(titleElement, originalText), 500);
}

// Улучшенная обработка форм с валидацией
function validateForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            showError(input, 'Это поле обязательно для заполнения');
            isValid = false;
        } else {
            clearError(input);
        }

        if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
            showError(input, 'Введите корректный email');
            isValid = false;
        }

        if (input.type === 'tel' && input.value && !isValidPhone(input.value)) {
            showError(input, 'Введите корректный номер телефона');
            isValid = false;
        }
    });

    return isValid;
}

function showError(input, message) {
    clearError(input);
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = 'red';
    errorElement.style.fontSize = '0.8rem';
    errorElement.style.marginTop = '5px';
    input.parentNode.appendChild(errorElement);
    input.style.borderColor = 'red';
}

function clearError(input) {
    const errorElement = input.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
    input.style.borderColor = '';
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^\+?[0-9\s\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Обработка формы бронирования
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateForm(this)) return;

    const name = this.querySelector('input[type="text"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const guests = this.querySelector('input[type="number"]').value;
    const datetime = this.querySelector('input[type="datetime-local"]').value;

    if (new Date(datetime) < new Date()) {
        showNotification('Пожалуйста, выберите дату и время в будущем.', 'error');
        return;
    }

    showNotification(`Спасибо, ${name}! Ваше бронирование на ${guests} человек на ${new Date(datetime).toLocaleString('ru-RU')} принято. Мы свяжемся с вами по телефону ${phone} для подтверждения.`, 'success');
    this.reset();
});

// Обработка контактной формы
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateForm(this)) return;

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    showNotification(`Спасибо, ${name}! Ваше сообщение отправлено. Мы ответим на ${email} в ближайшее время.`, 'success');
    this.reset();
});

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Анимация появления секций при скролле с улучшениями
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100); // Задержка для последовательного появления
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(section);
});

// Кнопка "Наверх" с улучшениями
const backToTopButton = document.getElementById('back-to-top');
let scrollTimer;

function debounce(func, wait) {
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(scrollTimer);
            func(...args);
        };
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(later, wait);
    };
}

window.addEventListener('scroll', debounce(() => {
    if (window.scrollY > 300) {
        backToTopButton.style.display = 'block';
        backToTopButton.style.animation = 'bounceIn 0.6s ease-out';
    } else {
        backToTopButton.style.display = 'none';
    }
}, 10));

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Параллакс эффект для фона
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    updateCart();

    // Добавление счетчика корзины в навигацию
    const nav = document.querySelector('header nav ul');
    const cartLi = document.createElement('li');
    cartLi.innerHTML = '<a href="#cart">Корзина <span class="cart-count">0</span></a>';
    nav.appendChild(cartLi);

    // Lazy loading для изображений
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src; // Загрузка изображения
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Клавиатурная навигация
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});


// FAQ functionality
const faqDetails = document.querySelectorAll('.faq-content details');
faqDetails.forEach(detail => {
    detail.addEventListener('toggle', () => {
        if (detail.open) {
            faqDetails.forEach(otherDetail => {
                if (otherDetail !== detail) {
                    otherDetail.open = false;
                }
            });
        }
    });
});

// Newsletter form
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;

        if (isValidEmail(email)) {
            showNotification('Спасибо за подписку!', 'success');
            e.target.reset();
        } else {
            showNotification('Введите корректный email адрес.', 'error');
        }
    });
}

// Cookie consent
const cookieConsent = document.getElementById('cookie-consent');
const acceptCookies = document.getElementById('accept-cookies');
const declineCookies = document.getElementById('decline-cookies');

if (cookieConsent && !localStorage.getItem('cookiesAccepted')) {
    setTimeout(() => {
        cookieConsent.style.display = 'block';
    }, 2000);
}

if (acceptCookies) {
    acceptCookies.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        if (cookieConsent) cookieConsent.style.display = 'none';
        showNotification('Cookies приняты!', 'success');
    });
}

if (declineCookies) {
    declineCookies.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'false');
        if (cookieConsent) cookieConsent.style.display = 'none';
        showNotification('Cookies отклонены.', 'info');
    });
}

// Enhanced form validation for booking and contact forms
function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Enhanced booking form validation
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = bookingForm.querySelectorAll('input, textarea');
        const name = inputs[0].value.trim(); // text input
        const phone = inputs[1].value.trim(); // tel input
        const guests = inputs[2].value; // number input
        const datetime = inputs[3].value; // datetime-local input
        const wishes = inputs[4] ? inputs[4].value.trim() : ''; // textarea if exists

        let isValid = true;
        let errors = [];

        if (!name) {
            errors.push('Имя обязательно');
            isValid = false;
        }

        if (!validatePhone(phone)) {
            errors.push('Введите корректный номер телефона');
            isValid = false;
        }

        if (!guests || guests < 1 || guests > 20) {
            errors.push('Количество гостей должно быть от 1 до 20');
            isValid = false;
        }

        if (!datetime) {
            errors.push('Выберите дату и время');
            isValid = false;
        }

        if (isValid) {
            showNotification('Заявка на бронирование отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
            e.target.reset();
        } else {
            showNotification('Исправьте следующие ошибки: ' + errors.join(', '), 'error');
        }
    });
}

// Enhanced contact form validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll('input, textarea');
        const name = inputs[0].value.trim(); // text input
        const email = inputs[1].value.trim(); // email input
        const message = inputs[2].value.trim(); // textarea

        let isValid = true;
        let errors = [];

        if (!name) {
            errors.push('Имя обязательно');
            isValid = false;
        }

        if (!isValidEmail(email)) {
            errors.push('Введите корректный email');
            isValid = false;
        }

        if (!message) {
            errors.push('Сообщение обязательно');
            isValid = false;
        }

        if (isValid) {
            showNotification('Сообщение отправлено! Мы ответим вам в ближайшее время.', 'success');
            e.target.reset();
        } else {
            showNotification('Исправьте следующие ошибки: ' + errors.join(', '), 'error');
        }
    });
}

// Keyboard navigation enhancements
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        });
    }

    // Tab navigation for skip links
    if (e.key === 'Tab') {
        const skipLinks = document.querySelectorAll('.skip-link');
        skipLinks.forEach(link => {
            if (link === document.activeElement) {
                link.style.top = '6px';
            } else {
                link.style.top = '-40px';
            }
        });
    }
});

// Lazy loading for images
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedScroll = debounce(() => {
    // Handle scroll-based animations or effects here
}, 16);

window.addEventListener('scroll', debouncedScroll);