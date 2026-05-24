async function loadSales() {
  const products = await getJson(API.products);
  const sales = await getJson(API.sales);

  document.getElementById('productId').innerHTML = products.map((product) => `
    <option value="${product.id}">${product.name} - KSh ${product.price}</option>
  `).join('');

  document.getElementById('salesTable').innerHTML = sales.map((sale) => `
    <tr>
      <td>${sale.productName}</td>
      <td>${sale.quantity}</td>
      <td>KSh ${sale.total}</td>
      <td>${sale.payment}</td>
      <td>${sale.date}</td>
    </tr>
  `).join('');
}

async function recordSale(event) {
  event.preventDefault();

  const data = {
    productId: document.getElementById('productId').value,
    quantity: document.getElementById('saleQuantity').value,
    payment: document.getElementById('payment').value
  };

  await sendJson(API.sales, 'POST', data);
  event.target.reset();
  loadSales();
}

document.getElementById('salesForm')?.addEventListener('submit', recordSale);
loadSales();
