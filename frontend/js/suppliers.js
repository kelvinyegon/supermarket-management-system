async function loadSuppliers() {
  const suppliers = await getJson(API.suppliers);
  const table = document.getElementById('suppliersTable');

  table.innerHTML = suppliers.map((supplier) => `
    <tr>
      <td>${supplier.name}</td>
      <td>${supplier.contact}</td>
      <td>${supplier.email}</td>
      <td>${supplier.items}</td>
      <td><span class="badge">${supplier.status}</span></td>
    </tr>
  `).join('');
}

async function addSupplier(event) {
  event.preventDefault();

  const data = {
    name: document.getElementById('supplierName').value,
    contact: document.getElementById('supplierContact').value,
    email: document.getElementById('supplierEmail').value,
    items: document.getElementById('supplierItems').value,
    status: document.getElementById('supplierStatus').value
  };

  await sendJson(API.suppliers, 'POST', data);
  event.target.reset();
  loadSuppliers();
}

document.getElementById('supplierForm')?.addEventListener('submit', addSupplier);
loadSuppliers();
