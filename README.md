# ESTETIC - Косметологический центр

Полнофункциональное веб-приложение для управления косметологическим центром с REST API backend'ом и интерактивным frontend'ом.

## 📋 Структура проекта

```
УП/
├── frontend/                   # Фронтенд приложение
│   ├── index.html              # Главная HTML страница
│   ├── css/
│   │   └── style.css           # Стили приложения
│   ├── js/
│   │   ├── config.js           # Конфигурация API
│   │   ├── api.js              # API клиент
│   │   ├── auth.js             # Управление аутентификацией
│   │   └── app.js              # Основная логика приложения
│   └── assets/
│       ├── 2.jpeg              # Изображение героя
│       └── 3.jpg               # Карта расположения
│
├── backend/                    # REST API backend
│   ├── app.py                  # Главное приложение Flask
│   ├── config.py               # Конфигурация
│   ├── requirements.txt        # Зависимости Python
│   ├── db/
│   │   ├── __init__.py
│   │   └── init.py             # Инициализация БД SQLite3
│   ├── controllers/            # Логика обработки запросов
│   │   ├── users_controller.py
│   │   ├── services_controller.py
│   │   ├── appointments_controller.py
│   │   ├── certificates_controller.py
│   │   ├── centers_controller.py
│   │   ├── auth_controller.py
│   │   └── callback_controller.py
│   ├── routes/                 # API маршруты
│   │   ├── users.py
│   │   ├── services.py
│   │   ├── appointments.py
│   │   ├── certificates.py
│   │   ├── centers.py
│   │   ├── auth.py
│   │   └── callback.py
│   └── utils/
│       ├── validation.py       # Валидация данных
│       └── response.py         # Форматирование ответов
│
└── README.md                   # Этот файл
```

## 🚀 Быстрый старт

### Требования

- Python 3.8+
- Node.js (опционально, если нужен build system)
- Flask и Flask-CORS (см. requirements.txt)

### Установка и запуск Backend

```bash
cd backend

# Установить зависимости
pip install -r requirements.txt

# Запустить сервер
python app.py
```

Backend запустится на **http://localhost:5000**

### Запуск Frontend

```bash
cd frontend

# Использовать встроенный HTTP сервер Python
python -m http.server 8000
```

Frontend будет доступен на **http://localhost:8000**

Или используйте любой другой HTTP сервер:
```bash
# Live Server в VS Code
# или
npx http-server
```

## 🔌 API Endpoints

### Аутентификация
- `POST /api/auth/login` - Вход в систему
- `POST /api/auth/register` - Регистрация нового пользователя
- `POST /api/auth/reset-password` - Восстановление пароля

### Пользователи
- `GET /api/users` - Получить всех пользователей
- `GET /api/users/<id>` - Получить пользователя по ID
- `POST /api/users` - Создать пользователя
- `PUT /api/users/<id>` - Обновить пользователя
- `DELETE /api/users/<id>` - Удалить пользователя

### Услуги
- `GET /api/services` - Получить все услуги
- `GET /api/services/<id>` - Получить услугу по ID
- `POST /api/services` - Создать услугу
- `PUT /api/services/<id>` - Обновить услугу
- `DELETE /api/services/<id>` - Удалить услугу

### Записи (Appointments)
- `GET /api/appointments` - Получить все записи
- `GET /api/appointments/<id>` - Получить запись по ID
- `POST /api/appointments` - Создать запись
- `PUT /api/appointments/<id>` - Обновить запись
- `DELETE /api/appointments/<id>` - Удалить запись

### Центры
- `GET /api/centers` - Получить все центры
- `GET /api/centers/<id>` - Получить центр по ID
- `POST /api/centers` - Создать центр
- `PUT /api/centers/<id>` - Обновить центр
- `DELETE /api/centers/<id>` - Удалить центр

### Сертификаты
- `GET /api/certificates` - Получить все сертификаты
- `GET /api/certificates/<id>` - Получить сертификат по ID
- `POST /api/certificates` - Создать сертификат
- `PUT /api/certificates/<id>` - Обновить сертификат
- `DELETE /api/certificates/<id>` - Удалить сертификат

### Callback (Заявки на обратный звонок)
- `POST /api/callback` - Отправить заявку на обратный звонок

## 📝 Примеры API запросов

### Вход в систему
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"anna@example.com","password":"password123"}'
```

### Регистрация
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "first_name":"Иван",
    "last_name":"Иванов",
    "email":"ivan@example.com",
    "phone":"+7 (999) 123-45-67",
    "password":"password123",
    "center_id":1
  }'
```

### Получить все услуги
```bash
curl -X GET http://localhost:5000/api/services
```

### Отправить заявку на обратный звонок
```bash
curl -X POST http://localhost:5000/api/callback \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Иванова Анна",
    "phone":"+7 (999) 123-45-67",
    "service_id":1
  }'
```

## 🔐 Аутентификация

Frontend использует localStorage для сохранения данных пользователя. API возвращает данные пользователя после успешной аутентификации.

**Пример ответа при входе:**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "id": 1,
    "email": "anna@example.com",
    "first_name": "Анна",
    "last_name": "Иванова",
    "phone": "+7 (999) 123-45-67",
    "role": "Клиент"
  }
}
```

## 🗄️ База данных

Приложение использует **SQLite3** с автоматической инициализацией при первом запуске.

**Таблицы:**
- `users` - Пользователи системы
- `centers` - Косметологические центры
- `services` - Услуги
- `appointments` - Записи на приемы
- `certificates` - Сертификаты
- `statuses` - Статусы записей
- `roles` - Роли пользователей
- `duties` - Должности специалистов

## 📋 Функциональность

### Frontend
✅ Одностраничное приложение (SPA)
✅ Аутентификация и регистрация
✅ Профиль пользователя
✅ Каталог услуг и прайс-лист
✅ Отзывы клиентов
✅ Новости и акции
✅ Форма обратного звонка
✅ Контакты и местоположение
✅ Мобильная адаптивность
✅ Интеграция с REST API

### Backend
✅ REST API на Flask
✅ CORS поддержка
✅ Валидация данных
✅ Обработка ошибок
✅ SQLite3 база данных
✅ Автоинициализация БД
✅ 5 основных ресурсов (users, services, appointments, certificates, centers)
✅ Дополнительные endpoints (auth, callback)

## 🛠️ Технологический стек

### Frontend
- **HTML5** - Разметка
- **CSS3** - Стилизация с переменными и медиа-запросами
- **Vanilla JavaScript** - Без фреймворков
- **Font Awesome 6.4.0** - Иконки
- **Google Fonts** - Типографика (Montserrat, Playfair Display)

### Backend
- **Python 3.8+**
- **Flask 3.0.0** - Веб-фреймворк
- **Flask-CORS 4.0.0** - CORS поддержка
- **SQLite3** - База данных

## 🔒 Безопасность

- ✅ CORS настроен на localhost
- ✅ JSON валидация
- ⚠️ TODO: Хеширование паролей (bcrypt)
- ⚠️ TODO: JWT токены
- ⚠️ TODO: HTTPS в production

## 📱 Мобильная адаптивность

Приложение полностью адаптивно для мобильных устройств с точками разлома:
- 768px - Планшеты
- 900px - Большие планшеты
- 1024px - Десктопы
- 1100px - Широкие экраны

## 🚀 Производство (Production)

Для развертывания в production:

1. **Backend:**
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

2. **Frontend:**
   - Использовать Nginx или другой HTTP сервер
   - Обновить API_BASE_URL в config.js

3. **HTTPS:** Использовать SSL/TLS сертификаты

4. **Database:** Рассмотреть миграцию на PostgreSQL

## 📞 Контакты разработчика

Косметология "ESTETIC"
📍 г. Кострома, ТЦ "Шкатулка", ул. Советская 28
📱 +7 (877) 000-34-52
🕐 Пн-Пт: 9:00-20:00, Сб-Вс: 10:00-18:00

## 📄 Лицензия

Все права защищены © 2025 Косметология "ESTETIC"

---

**Версия:** 1.0.0
**Последнее обновление:** Декабрь 2025
**Статус:** Production Ready ✅
