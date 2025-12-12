// Система управления пользователями
class UserManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Загружаем пользователя из localStorage
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            this.updateUI();
        }
    }

    login(email, password) {
        // В реальном приложении здесь был бы запрос к серверу
        // Для демонстрации используем тестовых пользователей
        const testUsers = [
            {
                id: 1,
                email: 'anna@example.com',
                password: 'password123',
                name: 'Анна',
                fullname: 'Анна Иванова',
                phone: '+7 (999) 123-45-67',
                memberSince: 'января 2024',
                avatar: 'А'
            },
            {
                id: 2,
                email: 'test@example.com',
                password: 'test123',
                name: 'Тест',
                fullname: 'Тестовый Пользователь',
                phone: '+7 (999) 999-99-99',
                memberSince: 'декабря 2023',
                avatar: 'Т'
            }
        ];

        const user = testUsers.find(u => u.email === email && u.password === password);

        if (user) {
            // Удаляем пароль из объекта пользователя
            const { password, ...userWithoutPassword } = user;
            this.currentUser = userWithoutPassword;

            // Сохраняем в localStorage
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

            // Обновляем интерфейс
            this.updateUI();

            // Показываем уведомление
            this.showNotification('Вход выполнен успешно!', 'success');

            return true;
        }

        this.showNotification('Неверный email или пароль', 'error');
        return false;
    }

    register(name, email, phone, password, confirmPassword) {
        // Проверяем пароли
        if (password !== confirmPassword) {
            this.showNotification('Пароли не совпадают', 'error');
            return false;
        }

        // Проверяем email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showNotification('Введите корректный email', 'error');
            return false;
        }

        // Создаем нового пользователя
        const newUser = {
            id: Date.now(),
            email,
            name: name.split(' ')[0],
            fullname: name,
            phone,
            memberSince: this.getCurrentMonthYear(),
            avatar: name.charAt(0).toUpperCase()
        };

        // Сохраняем в localStorage
        this.currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        // Обновляем интерфейс
        this.updateUI();

        // Показываем уведомление
        this.showNotification('Регистрация прошла успешно!', 'success');

        return true;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        this.showNotification('Вы вышли из системы', 'info');
    }

    updateUI() {
        const loginBtn = document.getElementById('login-btn');
        const userMenuBtn = document.getElementById('user-menu-btn');
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');

        if (this.currentUser) {
            // Пользователь авторизован - показываем кнопку профиля
            if (loginBtn) {
                loginBtn.style.display = 'none';
                loginBtn.style.opacity = '0';
            }
            if (userMenuBtn) {
                userMenuBtn.style.display = 'flex';
                userMenuBtn.style.opacity = '1';
                
                // Обновляем данные пользователя в кнопке
                if (userAvatar) userAvatar.textContent = this.currentUser.avatar;
                if (userName) userName.textContent = this.currentUser.name;
            }

            // Обновляем данные в профиле
            this.updateProfilePage();
        } else {
            // Пользователь не авторизован - показываем кнопку входа
            if (loginBtn) {
                loginBtn.style.display = 'block';
                loginBtn.style.opacity = '1';
            }
            if (userMenuBtn) {
                userMenuBtn.style.display = 'none';
                userMenuBtn.style.opacity = '0';
            }
        }
    }

    updateProfilePage() {
        if (!this.currentUser) return;

        // Обновляем данные на странице профиля
        const elements = {
            'profile-avatar': this.currentUser.avatar,
            'profile-fullname': this.currentUser.fullname,
            'profile-email': this.currentUser.email,
            'profile-phone': this.currentUser.phone,
            'profile-since': this.currentUser.memberSince
        };

        for (const [id, value] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element) element.textContent = value;
        }
    }

    showNotification(message, type = 'info') {
        // Удаляем предыдущие уведомления
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Создаем новое уведомление
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Удаляем уведомление через 5 секунд
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.opacity = '0';
                notification.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }
        }, 5000);
    }

    getCurrentMonthYear() {
        const months = [
            'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
            'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
        ];
        const now = new Date();
        return `${months[now.getMonth()]} ${now.getFullYear()}`;
    }
}

// Инициализация менеджера пользователей
const userManager = new UserManager();

// Основные обработчики событий
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    setupForgotPassword();
    setupUserDropdown();
    
    // Автоматическое заполнение формы входа для демонстрации
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    if (loginEmail && loginPassword) {
        loginEmail.value = 'anna@example.com';
        loginPassword.value = 'password123';
    }

    // Параллакс эффект для шапки при скролле
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.08)';
            header.style.padding = '20px 0';
        }
    });
});

function initializeEventListeners() {
    // Навигация
    document.querySelectorAll('.nav-link, .back-link, .btn, .logo, .footer-links a, .service-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Формы авторизации
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    
    // Переключение вкладок
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', handleAuthTabSwitch);
    });
    
    document.querySelectorAll('.service-tab').forEach(tab => {
        tab.addEventListener('click', handleServiceTabSwitch);
    });

    // Другие обработчики
    document.getElementById('switch-to-register').addEventListener('click', switchToRegister);
    document.getElementById('switch-to-login').addEventListener('click', switchToLogin);
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.querySelector('.mobile-menu-btn').addEventListener('click', toggleMobileMenu);
    
    // Маска телефона
    const phoneInput = document.getElementById('register-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneNumber);
    }

    // Обработка формы обратного звонка
    const callbackForm = document.getElementById('callbackForm');
    if (callbackForm) {
        callbackForm.addEventListener('submit', handleCallbackForm);
    }
}

function handleNavigation(e) {
    e.preventDefault();
    const pageId = this.getAttribute('data-page') || 'home';
    
    if (pageId === 'profile' && !userManager.currentUser) {
        userManager.showNotification('Для доступа к профилю необходимо войти в систему', 'error');
        showPage('login');
        return;
    }
    
    showPage(pageId);
}

function showPage(pageId) {
    // Скрыть все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Показать выбранную страницу
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Обновить активную ссылку в навигации
    document.querySelectorAll('.nav-link').forEach(navLink => {
        navLink.classList.remove('active');
    });

    // Найти ссылку на текущую страницу и сделать её активной
    const activeNavLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (activeNavLink) {
        activeNavLink.classList.add('active');
    }

    // Закрыть мобильное меню, если оно открыто
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.remove('active');
    }
    
    const menuIcon = document.querySelector('.mobile-menu-btn i');
    if (menuIcon && menuIcon.classList.contains('fa-times')) {
        menuIcon.className = 'fas fa-bars';
    }

    // Прокрутка к верху страницы
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (userManager.login(email, password)) {
        showPage('home');
    }
}

function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;

    if (userManager.register(name, email, phone, password, confirmPassword)) {
        showPage('profile');
    }
}

function handleAuthTabSwitch() {
    const tabId = this.getAttribute('data-tab');

    // Обновляем активные вкладки
    document.querySelectorAll('.auth-tab').forEach(t => {
        t.classList.remove('active');
    });
    this.classList.add('active');

    // Показываем соответствующую форму
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById(`${tabId}-form`).classList.add('active');
}

function handleServiceTabSwitch() {
    const tabId = this.getAttribute('data-tab');

    // Обновляем активные вкладки
    document.querySelectorAll('.service-tab').forEach(t => {
        t.classList.remove('active');
    });
    this.classList.add('active');

    // Показываем соответствующий список
    document.querySelectorAll('.services-list').forEach(list => {
        list.classList.remove('active');
    });
    document.getElementById(`${tabId}-services`).classList.add('active');
}

function switchToRegister(e) {
    e.preventDefault();

    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelector('.auth-tab[data-tab="register"]').classList.add('active');

    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });

    document.getElementById('register-form').classList.add('active');
}

function switchToLogin(e) {
    e.preventDefault();

    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelector('.auth-tab[data-tab="login"]').classList.add('active');

    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });

    document.getElementById('login-form').classList.add('active');
}

function handleLogout(e) {
    e.preventDefault();
    userManager.logout();
    showPage('home');
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const icon = this.querySelector('i');
    
    navLinks.classList.toggle('active');
    icon.className = navLinks.classList.contains('active')
        ? 'fas fa-times'
        : 'fas fa-bars';
}

function formatPhoneNumber(e) {
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
    e.target.value = !x[2] ? x[1] : '+' + x[1] + ' (' + x[2] + ') ' + x[3] + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
}

function setupForgotPassword() {
    const modal = document.getElementById('forgot-password-modal');
    const closeBtn = document.querySelector('.modal-close');
    const sendBtn = document.getElementById('send-reset-link');
    const emailInput = document.getElementById('forgot-email');
    const switchToLogin = document.querySelector('.switch-to-login');

    // Показать модальное окно
    function showModal() {
        modal.classList.add('active');
        emailInput.focus();
    }

    // Скрыть модальное окно
    function hideModal() {
        modal.classList.remove('active');
        emailInput.value = '';
    }

    // Обработка отправки ссылки
    function sendResetLink() {
        const email = emailInput.value.trim();

        if (!email) {
            userManager.showNotification('Введите email', 'error');
            return;
        }

        // Проверка email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            userManager.showNotification('Введите корректный email', 'error');
            return;
        }

        // Симуляция отправки ссылки
        userManager.showNotification(`Ссылка для восстановления пароля отправлена на ${email}`, 'success');
        hideModal();

        // В реальном приложении здесь был бы запрос к серверу
        console.log('Ссылка для восстановления отправлена на:', email);
    }

    // Обработчик для ссылки "Забыли пароль?"
    const forgotPasswordLink = document.getElementById('forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function (e) {
            e.preventDefault();
            showModal();
        });
    }

    // Обработчики для модального окна
    if (closeBtn) closeBtn.addEventListener('click', hideModal);
    if (sendBtn) sendBtn.addEventListener('click', sendResetLink);

    // Обработка нажатия Enter в поле email
    if (emailInput) {
        emailInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                sendResetLink();
            }
        });
    }

    // Переход ко входу
    if (switchToLogin) {
        switchToLogin.addEventListener('click', function (e) {
            e.preventDefault();
            hideModal();
            switchToLogin();
        });
    }

    // Закрытие по клику вне модального окна
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                hideModal();
            }
        });
    }

    // Закрытие по ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            hideModal();
        }
    });
}

function setupUserDropdown() {
    document.addEventListener('click', function (e) {
        const userBtn = document.getElementById('user-menu-btn');
        const dropdown = document.querySelector('.user-dropdown');

        // Если кликнули по кнопке профиля
        if (e.target.closest('#user-menu-btn')) {
            e.preventDefault();

            // Если дропдаун уже открыт, закрываем его
            if (dropdown) {
                dropdown.remove();
                return;
            }

            // Проверяем, авторизован ли пользователь
            if (!userManager.currentUser) {
                userManager.showNotification('Войдите в систему', 'error');
                return;
            }

            // Создаем дропдаун
            createUserDropdown();
        }
        // Если кликнули вне дропдауна и кнопки профиля
        else if (dropdown && !e.target.closest('.user-dropdown')) {
            dropdown.remove();
        }
    });
}

function createUserDropdown() {
    const userBtn = document.getElementById('user-menu-btn');
    const user = userManager.currentUser;

    // Создаем элемент дропдауна
    const dropdown = document.createElement('div');
    dropdown.className = 'user-dropdown';

    // Заполняем дропдаун информацией
    dropdown.innerHTML = `
        <div class="dropdown-header">
            <h4>${user.fullname}</h4>
            <p>${user.email}</p>
        </div>
        <a href="#" class="dropdown-item" data-page="profile">
            <i class="fas fa-user"></i> Мой профиль
        </a>
        <a href="#" class="dropdown-item" data-page="services">
            <i class="fas fa-calendar-alt"></i> Мои записи
        </a>
        <a href="#" class="dropdown-item" data-page="prices">
            <i class="fas fa-star"></i> Избранные услуги
        </a>
        <a href="#" class="dropdown-item" data-page="callback">
            <i class="fas fa-plus-circle"></i> Записаться онлайн
        </a>
        <div class="dropdown-item logout" id="dropdown-logout-btn">
            <i class="fas fa-sign-out-alt"></i> Выйти из системы
        </div>
    `;

    // Добавляем дропдаун в DOM
    document.body.appendChild(dropdown);

    // Позиционируем дропдаун рядом с кнопкой
    const btnRect = userBtn.getBoundingClientRect();
    dropdown.style.position = 'fixed';
    dropdown.style.top = `${btnRect.bottom + window.scrollY}px`;
    dropdown.style.right = `${window.innerWidth - btnRect.right}px`;

    // Обработчики кликов в дропдауне
    dropdown.querySelectorAll('.dropdown-item[data-page]').forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            dropdown.remove();
        });
    });

    // Обработчик выхода
    const logoutBtn = dropdown.querySelector('#dropdown-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            userManager.logout();
            dropdown.remove();
            showPage('home');
        });
    }
}

function handleCallbackForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    
    // В реальном приложении здесь была бы отправка данных на сервер
    console.log('Заявка на обратный звонок:', { name, phone });
    
    // Показываем сообщение об успехе
    document.getElementById('callback-form-container').style.display = 'none';
    document.getElementById('callback-success').style.display = 'block';
    
    // Очищаем форму
    e.target.reset();
}