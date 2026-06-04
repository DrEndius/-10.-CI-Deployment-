const http = require('http');

// Визначаємо порт (як у першому завданні)
const PORT = process.argv[2] || process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // 1. Додаємо обов'язкові безпекові заголовки для ВСІХ відповідей
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    
    // 2. Додаємо CORS-заголовок
    res.setHeader('Access-Control-Allow-Origin', '*');

    // 3. Обробка CORS-запиту OPTIONS для /health
    if (req.method === 'OPTIONS' && req.url === '/health') {
        res.writeHead(204);
        return res.end();
    }

    // 4. Роут GET /health (Повертає JSON)
    if (req.method === 'GET' && req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true }));
    }

    // 5. Роут GET /boom (Симуляція внутрішньої помилки 500)
    if (req.method === 'GET' && req.url === '/boom') {
        // Загортаємо в try-catch або просто повертаємо 500, щоб сервер НЕ впав
        try {
            throw new Error('Boom!');
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            return res.end('Internal Server Error');
        }
    }

    // Для всіх інших неіснуючих роутів
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
});

// Додатковий захист: перехоплюємо глобальні помилки, щоб сервер гарантовано жив
process.on('uncaughtException', (err) => {
    console.error('Перехоплено непередбачувану помилку:', err);
});

// Запуск сервера
server.listen(PORT, () => {
    console.log(`Hardened server is running on port ${PORT}`);
});