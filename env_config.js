const http = require('http');

// 1. Визначаємо порт: спочатку перевіряємо аргумент командного рядка (якщо є),
// якщо немає — беремо з process.env.PORT, якщо і там порожньо — ставимо дефолтний 3000.
const cliPort = process.argv[2];
const PORT = cliPort || process.env.PORT || 3000;

// 2. Створюємо HTTP-сервер
const server = http.createServer((req, res) => {
    // Обробляємо запит GET /
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Hello World!');
    } else {
        // Для інших роутів повертаємо 404 Not Found
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

// 3. Запускаємо сервер
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});