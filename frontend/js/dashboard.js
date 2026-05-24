async function loadDashboard() {
  const data = await getJson(API.dashboard);

  document.getElementById('totalProducts').textContent = data.totalProducts;
  document.getElementById('totalRevenue').textContent = `KSh ${data.totalRevenue}`;
  document.getElementById('totalStock').textContent = data.totalStock;
  document.getElementById('lowStockCount').textContent = data.lowStockCount;

  const recentSales = document.getElementById('recentSales');
  recentSales.innerHTML = data.recentSales.map((sale) => `
    <tr>
      <td>${sale.productName}</td>
      <td>${sale.quantity}</td>
      <td>KSh ${sale.total}</td>
      <td>${sale.payment}</td>
      <td>${sale.date}</td>
    </tr>
  `).join('');

  const chart = document.getElementById('categoryChart');
  chart.innerHTML = data.categorySummary.map((item) => `
    <div
      class="bar"
      title="${item.category}: ${item.count}"
      style="height:${60 + item.count * 35}px"
    ></div>
  `).join('');
}

loadDashboard();
