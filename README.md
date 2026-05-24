# SmartMart Supermarket Management System

A professional supermarket item management system built with HTML, CSS, JavaScript, Node.js and Express.

The design is inspired by SoundCloud, using a dark desktop-first layout with orange accent colors, sidebar navigation, dashboard cards and smooth hover effects.

## Features

- Dashboard page
- Product management page
- Inventory management page
- Sales and orders page
- Suppliers page
- Reports page
- JSON database
- REST API
- Add, edit, delete and search products
- Automatic stock deduction after sales
- Low stock monitoring
- Print/download reports

## Folder Structure

```text
supermarket-management-system/
├── backend/
│   ├── controllers/
│   ├── database/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── css/
│   ├── images/
│   ├── js/
│   ├── dashboard.html
│   ├── index.html
│   ├── inventory.html
│   ├── products.html
│   ├── reports.html
│   ├── sales.html
│   └── suppliers.html
├── package.json
├── .gitignore
└── README.md
```

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- JSON file storage

## Run Locally

```bash
npm install
npm start
```

Open:

```text
http://localhost:5000
```

## API Routes

```text
GET    /api/dashboard
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
GET    /api/sales
POST   /api/sales
GET    /api/suppliers
POST   /api/suppliers
```

## Product Fields

- Product name
- Category
- Barcode
- Price
- Quantity
- Supplier
- Expiry date
- Status
- Image

## Author

Kelvin Yegon

## License

MIT License


to get this code git clone :https://github.com/kelvinyegon/supermarket-management
