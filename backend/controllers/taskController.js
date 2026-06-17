const pool = require('../config/db');

// GET /tasks - Получить список задач
exports.getTasks = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при получении данных' });
    }
};

// POST /tasks - Создать задачу
exports.createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) return res.status(400).json({ error: 'Поле title обязательно' });

        const result = await pool.query(
            'INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING *',
            [title, description, 'new']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при создании задачи' });
    }
};

// PUT /tasks/:id - Изменить статус
exports.updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ['new', 'in_progress', 'done'];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ error: 'Недопустимый статус' });
        }

        const result = await pool.query(
            'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
            [status, id]
        );

        if (result.rows.length === 0) return res.status(404).json({ error: 'Задача не найдена' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при обновлении статуса' });
    }
};

// DELETE /tasks/:id - Удалить задачу
exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) return res.status(404).json({ error: 'Задача не найдена' });
        res.json({ message: 'Задача успешно удалена' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при удалении задачи' });
    }
};