function getCurrentDate() {
    return new Date().toISOString();
}

function formatProduct(product) {
    return `Товар: ${product.name}, Цена: ${product.price} руб.`;
}

module.exports = {
    getCurrentDate,
    formatProduct
};