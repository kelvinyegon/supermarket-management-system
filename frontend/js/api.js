const API = {
  products: '/api/products',
  dashboard: '/api/dashboard',
  sales: '/api/sales',
  suppliers: '/api/suppliers'
};

async function getJson(url) {
  const response = await fetch(url);
  return response.json();
}

async function sendJson(url, method, data) {
  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  return response.json();
}
