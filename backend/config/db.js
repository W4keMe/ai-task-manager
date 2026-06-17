const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',                  // Ваш пользователь в pgAdmin
    host: 'localhost',
    database: 'task_manager_db',       // Имя созданной БД
    password: '11052007', // Укажите ваш личный пароль!
    port: 5432,                        // Стандартный порт PostgreSQL
});

module.exports = pool;