let editingId = null;

async function loadProducts() {
  const search = document.getElementById('searchInput')?.value || '';
  const products = await getJson(`${API.products}?search=${encodeURIComponent(search)}`);
  const table = document.getElementById('productsTable');

  table.innerHTML = products.map((product) => `
    <tr>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${product.barcode}</td>
      <td>KSh ${product.price}</td>
      <td>${product.quantity}</td>
      <td>${product.supplier}</td>
      <td><span class="badge">${product.status}</span></td>
      <td>
        <button class="secondary" onclick='editProduct(${JSON.stringify(product)})'>Edit</button>
        <button class="danger" onclick="deleteProduct(${product.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

async function saveProduct(event) {
  event.preventDefault();

  const data = {
    name: document.getElementById('name').value,
    category: document.getElementById('category').value,
    barcode: document.getElementById('barcode').value,
    price: document.getElementById('price').value,
    quantity: document.getElementById('quantity').value,
    supplier: document.getElementById('supplier').value,
    expiryDate: document.getElementById('expiryDate').value,
    status: document.getElementById('status').value
  };

  if (editingId) {
    await sendJson(`${API.products}/${editingId}`, 'PUT', data);
    editingId = null;
  } else {
    await sendJson(API.products, 'POST', data);
  }

  event.target.reset();
  loadProducts();
}

function editProduct(product) {
  editingId = product.id;

  document.getElementById('name').value = product.name;
  document.getElementById('category').value = product.category;
  document.getElementById('barcode').value = product.barcode;
  document.getElementById('price').value = product.price;
  document.getElementById('quantity').value = product.quantity;
  document.getElementById('supplier').value = product.supplier;
  document.getElementById('expiryDate').value = product.expiryDate;
  document.getElementById('status').value = product.status;
}

async function deleteProduct(id) {
  await fetch(`${API.products}/${id}`, {
    method: 'DELETE'
  });

  loadProducts();
}

document.getElementById('productForm')?.addEventListener('submit', saveProduct);
document.getElementById('searchInput')?.addEventListener('input', loadProducts);
loadProducts();
