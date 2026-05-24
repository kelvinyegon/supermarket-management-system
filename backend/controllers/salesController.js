const { readJson, writeJson, nextId } = require('./store');

function getSales(req, res) {
  res.json(readJson('sales.json'));
}

function createSale(req, res) {
  const sales = readJson('sales.json');
  const products = readJson('products.json');

  const product = products.find((item) => item.id === Number(req.body.productId));

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const quantity = Number(req.body.quantity);

  if (product.quantity < quantity) {
    return res.status(400).json({ message: 'Insufficient stock' });
  }

  product.quantity = product.quantity - quantity;
  product.status = product.quantity <= 10 ? 'Low Stock' : 'Available';

  const sale = {
    id: nextId(sales),
    productId: product.id,
    productName: product.name,
    quantity,
    total: quantity * Number(product.price),
    payment: req.body.payment || 'Cash',
    date: new Date().toISOString().slice(0, 10)
  };

  sales.push(sale);
  writeJson('sales.json', sales);
  writeJson('products.json', products);

  res.status(201).json(sale);
}

module.exports = {
  getSales,
  createSale
};
