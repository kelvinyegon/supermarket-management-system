const { readJson, writeJson, nextId } = require('./store');

function getSuppliers(req, res) {
  res.json(readJson('suppliers.json'));
}

function createSupplier(req, res) {
  const suppliers = readJson('suppliers.json');

  const supplier = {
    id: nextId(suppliers),
    name: req.body.name,
    contact: req.body.contact,
    email: req.body.email,
    items: req.body.items,
    status: req.body.status || 'Active'
  };

  suppliers.push(supplier);
  writeJson('suppliers.json', suppliers);

  res.status(201).json(supplier);
}

module.exports = {
  getSuppliers,
  createSupplier
};
