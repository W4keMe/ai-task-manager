# AI Task Manager

Веб-приложение для управления задачами (Junior-уровень).

## Инструкция по запуску

### 1. База данных
1. Создайте БД `task_manager_db` в PostgreSQL.
2. Выполните скрипт из файла `/backend/db.sql`.

### 2. Бэкенд (Node.js)
1. Перейдите в папку: `cd backend`
2. Установите зависимости: `npm install`
3. Запустите сервер: `node server.js` (работает на порту 5000).

### 3. Фронтенд (React)
1. Откройте новый терминал и перейдите в папку: `cd frontend`
2. Установите зависимости: `npm install`
3. Запустите клиент: `npm run dev`

### 4. Python-скрипт
1. Установите библиотеку: `pip install psycopg2-binary`
2. Из папки `scripts` запустите: `python export_tasks.py`