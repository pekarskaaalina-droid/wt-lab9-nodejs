const http = require("http");
const fs = require("fs");
const utils = require("./utils");

// Читаем данные из JSON
const products = JSON.parse(
    fs.readFileSync("./data/products.json", "utf-8")
);

// Порт (для Render или локально)
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // ЗАДАНИЕ 9: API-маршрут для получения товаров
    if (req.method === "GET" && req.url === "/api/products") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(products));
        return;
    }

    // Главная страница (для проверки)
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Node.js сервер работает! Перейдите на /api/products");
        return;
    }

    // ЗАДАНИЕ 10: Обработка неизвестных маршрутов (404)
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Маршрут не найден", code: 404 }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
    console.log(`Время запуска: ${utils.getCurrentDate()}`);
    console.log("Для проверки API откройте /api/products");
});