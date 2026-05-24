const { readJson } = require('./store');

function getDashboard(req, res) {
  const products = readJson('products.json');
  const sales = readJson('sales.json');
  const suppliers = readJson('suppliers.json');

  const totalRevenue = sales.reduce((sum, sale) => sum + Number(sale.total), 0);
  const totalStock = products.reduce((sum, product) => sum + Number(product.quantity), 0);
  const lowStock = products.filter((product) => Number(product.quantity) <= 10);
  const categories = [...new Set(products.map((product) => product.category))];

  const categorySummary = categories.map((category) => {
    return {
      category,
      count: products.filter((product) => product.category === category).length
    };
  });

  res.json({
    totalProducts: products.length,
    totalRevenue,
    totalStock,
    lowStockCount: lowStock.length,
    suppliersCount: suppliers.length,
    lowStock,
    recentSales: sales.slice(-5).reverse(),
    categorySummary
  });
}

module.exports = {
  getDashboard
};
