const { readJson, writeJson, nextId } = require('./store');

const FILE = 'products.json';

function getProducts(req, res) {
  const search = String(req.query.search || '').toLowerCase();
  let products = readJson(FILE);

  if (search) {
    products = products.filter((product) => {
      return product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search) ||
        product.barcode.toLowerCase().includes(search);
    });
  }

  res.json(products);
}

function getProduct(req, res) {
  const products = readJson(FILE);
  const product = products.find((item) => item.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
}

function createProduct(req, res) {
  const products = readJson(FILE);

  const product = {
    id: nextId(products),
    name: req.body.name,
    category: req.body.category,
    barcode: req.body.barcode,
    price: Number(req.body.price),
    quantity: Number(req.body.quantity),
    supplier: req.body.supplier,
    expiryDate: req.body.expiryDate,
    status: req.body.status || 'Available',
    image: req.body.image || '/images/product.svg'
  };

  products.push(product);
  writeJson(FILE, products);

  res.status(201).json(product);
}

function updateProduct(req, res) {
  const products = readJson(FILE);
  const index = products.findIndex((item) => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products[index] = {
    ...products[index],
    ...req.body,
    price: Number(req.body.price ?? products[index].price),
    quantity: Number(req.body.quantity ?? products[index].quantity)
  };

  writeJson(FILE, products);
  res.json(products[index]);
}

function deleteProduct(req, res) {
  const products = readJson(FILE);
  const filtered = products.filter((item) => item.id !== Number(req.params.id));

  if (filtered.length === products.length) {
    return res.status(404).json({ message: 'Product not found' });
  }

  writeJson(FILE, filtered);
  res.json({ message: 'Product deleted successfully' });
}

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
