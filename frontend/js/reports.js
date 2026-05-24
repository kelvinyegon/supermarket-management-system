async function loadReports() {
  const dashboard = await getJson(API.dashboard);
  const sales = await getJson(API.sales);
  const products = await getJson(API.products);

  const bestSale = sales.reduce((best, sale) => {
    return sale.total > best.total ? sale : best;
  }, sales[0]);

  const lowest = products
    .slice()
    .sort((a, b) => a.quantity - b.quantity)[0];

  document.getElementById('reportSummary').innerHTML = `
    <div class="card">
      <span>Total Revenue</span>
      <h3>KSh ${dashboard.totalRevenue}</h3>
    </div>
    <div class="card">
      <span>Best Transaction</span>
      <h3>${bestSale.productName}</h3>
    </div>
    <div class="card">
      <span>Lowest Stock</span>
      <h3>${lowest.name}</h3>
    </div>
    <div class="card">
      <span>Suppliers</span>
      <h3>${dashboard.suppliersCount}</h3>
    </div>
  `;
}

function printReport() {
  window.print();
}

loadReports();
