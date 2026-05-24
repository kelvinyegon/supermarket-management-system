async function loadInventory() {
  const products = await getJson(API.products);
  const table = document.getElementById('inventoryTable');

  table.innerHTML = products.map((product) => {
    const level = product.quantity <= 10 ? 'Low Stock' : 'Good Stock';
    const badgeClass = product.quantity <= 10 ? 'red' : 'green';

    return `
      <tr>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.quantity}</td>
        <td>${product.expiryDate}</td>
        <td><span class="badge ${badgeClass}">${level}</span></td>
      </tr>
    `;
  }).join('');
}

loadInventory();
