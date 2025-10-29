// GroupHub - Main JavaScript File
// Анимации и интерактивность

document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeTypedText();
    initializeScrollEffects();
    initializeScheduleInteractions();
    initializeNotifications();
});

// Инициализация анимаций
function initializeAnimations() {
    // Анимация для текста с разделением
    if (typeof Splitting !== 'undefined') {
        Splitting();
        
        // Анимация появления букв
        anime({
            targets: '[data-splitting] .char',
            translateY: [100, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 1400,
            delay: (el, i) => 30 * i
        });
    }
    
    // Анимация появления карточек
    anime({
        targets: '.glass-card',
        translateY: [50, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 1000,
        delay: (el, i) => 200 * i
    });
    
    // Анимация плавающих элементов
    anime({
        targets: '.floating-element',
        translateY: [-10, 10],
        easing: 'easeInOutSine',
        duration: 4000,
        loop: true,
        direction: 'alternate',
        delay: (el, i) => 1000 * i
    });
}

// Инициализация печатного текста
function initializeTypedText() {
    if (typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: [
                'Ваш цифровой учебный помощник',
                'Объединяем студентов в одном месте',
                'Упрощаем учебный процесс',
                'Делаем учёбу эффективнее'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Эффекты при прокрутке
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдение за элементами
    document.querySelectorAll('.hover-lift').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Интерактивность расписания
function initializeScheduleInteractions() {
    const scheduleCells = document.querySelectorAll('.schedule-cell');
    
    scheduleCells.forEach(cell => {
        cell.addEventListener('click', function() {
            showScheduleModal(this);
        });
        
        // Hover эффекты
        cell.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        cell.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Модальное окно для расписания
function showScheduleModal(cell) {
    const subject = cell.querySelector('.font-semibold').textContent;
    const details = cell.querySelector('.text-sm').textContent;
    
    // Создание модального окна
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 transform scale-95">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold text-gray-900">Редактировать занятие</h3>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Предмет</label>
                    <input type="text" value="${subject}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Детали</label>
                    <input type="text" value="${details}" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Тип занятия</label>
                    <select class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="lecture">Лекция</option>
                        <option value="practice">Практика</option>
                        <option value="lab">Лабораторная</option>
                        <option value="seminar">Семинар</option>
                    </select>
                </div>
            </div>
            
            <div class="flex space-x-4 mt-8">
                <button onclick="saveSchedule(this)" class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    <i class="fas fa-save mr-2"></i>Сохранить
                </button>
                <button onclick="deleteSchedule(this)" class="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                    <i class="fas fa-trash mr-2"></i>Удалить
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Анимация появления
    anime({
        targets: modal.querySelector('div'),
        scale: [0.95, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutBack'
    });
}

// Закрытие модального окна
function closeModal(button) {
    const modal = button.closest('.fixed');
    anime({
        targets: modal.querySelector('div'),
        scale: [1, 0.95],
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInQuad',
        complete: () => modal.remove()
    });
}

// Сохранение расписания
function saveSchedule(button) {
    const modal = button.closest('.fixed');
    
    // Анимация загрузки
    button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Сохранение...';
    button.disabled = true;
    
    setTimeout(() => {
        showNotification('Расписание обновлено!', 'success');
        closeModal(button);
    }, 1000);
}

// Удаление расписания
function deleteSchedule(button) {
    if (confirm('Вы уверены, что хотите удалить это занятие?')) {
        showNotification('Занятие удалено', 'warning');
        closeModal(button);
    }
}

// Система уведомлений
function initializeNotifications() {
    // Проверка новых уведомлений каждые 30 секунд
    setInterval(checkNewNotifications, 30000);
    checkNewNotifications();
}

// Проверка новых уведомлений
function checkNewNotifications() {
    const notifications = [
        'Новый файл добавлен: Лабораторная работа 4',
        'Обновлено расписание на следующую неделю',
        'Новое объявление от старосты',
        'Приближается дедлайн: Курсовая работа'
    ];
    
    // Случайное уведомление для демонстрации
    if (Math.random() > 0.7) {
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        showNotification(randomNotification, 'info');
    }
}

// Показ уведомления
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'bg-green-500',
        warning: 'bg-yellow-500',
        error: 'bg-red-500',
        info: 'bg-blue-500'
    };
    
    const icons = {
        success: 'fas fa-check-circle',
        warning: 'fas fa-exclamation-triangle',
        error: 'fas fa-times-circle',
        info: 'fas fa-info-circle'
    };
    
    notification.className = `fixed top-20 right-4 ${colors[type]} text-white px-6 py-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="${icons[type]} text-xl"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Автоматическое исчезновение
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Плавная прокрутка к расписанию
function scrollToSchedule() {
    const scheduleSection = document.getElementById('schedule');
    if (scheduleSection) {
        scheduleSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Работа с localStorage для персональных данных
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Ошибка сохранения в localStorage:', error);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Ошибка загрузки из localStorage:', error);
        return null;
    }
}

// Экспорт данных
function exportData() {
    const data = {
        schedule: loadFromLocalStorage('schedule') || [],
        files: loadFromLocalStorage('files') || [],
        announcements: loadFromLocalStorage('announcements') || [],
        deadlines: loadFromLocalStorage('deadlines') || [],
        gpa: loadFromLocalStorage('gpa') || {}
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grouphub-data.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Импорт данных
function importData(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            Object.keys(data).forEach(key => {
                saveToLocalStorage(key, data[key]);
            });
            
            showNotification('Данные импортированы успешно!', 'success');
            setTimeout(() => location.reload(), 1000);
        } catch (error) {
            showNotification('Ошибка импорта данных', 'error');
        }
    };
    reader.readAsText(file);
}

// Обработка drag & drop для импорта
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].name.endsWith('.json')) {
        importData(files[0]);
    }
});

// Горячие клавиши
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S для быстрого сохранения
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        showNotification('Данные сохранены!', 'success');
    }
    
    // Escape для закрытия модальных окон
    if (e.key === 'Escape') {
        const modal = document.querySelector('.fixed');
        if (modal) {
            modal.remove();
        }
    }
});

// Обработка ошибок
window.addEventListener('error', function(e) {
    console.error('JavaScript ошибка:', e.error);
    showNotification('Произошла ошибка. Попробуйте обновить страницу.', 'error');
});

// Проверка подключения к интернету
window.addEventListener('online', () => {
    showNotification('Соединение восстановлено', 'success');
});

window.addEventListener('offline', () => {
    showNotification('Потеряно соединение с интернетом', 'warning');
});

// Инициализация Service Worker для оффлайн-работы
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(registration => {
            console.log('Service Worker зарегистрирован:', registration);
        })
        .catch(error => {
            console.log('Регистрация Service Worker не удалась:', error);
        });
}