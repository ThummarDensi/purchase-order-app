# Purchase Order Management System

A modern **React-based Purchase Order Management System** with full **talent management** functionality, dynamic forms, real-time validation, and responsive UI.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.0-purple)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

* [Features](#-features)
* [Demo](#-demo)
* [Quick Start](#-quick-start)
* [Project Structure](#-project-structure)
* [Components](#-components)
* [Validation Rules](#-validation-rules)
* [API Documentation](#-api-documentation)
* [Deployment](#-deployment)
* [Contributing](#-contributing)
* [Troubleshooting](#-troubleshooting)
* [Support](#-support)
* [License](#-license)
* [Acknowledgments](#-acknowledgments)

---

## ✨ Features

### 🎯 Core Functionality

* **Purchase Order Creation** – Complete PO form with all required fields
* **Talent Management** – Manage individual or group talent assignments
* **Dynamic Forms** – Add/remove multiple talent sections for Group PO
* **Real-time Validation** – Client-side validation for every field
* **Responsive Design** – Works on desktop, tablet, and mobile

### 📊 Purchase Order Details

* Client selection from dropdown
* PO type (Individual / Group)
* PO number with alphanumeric support
* Validated date selectors
* Budget with currency selection
* Full contact information capture

### 👥 Talent Management

* Job title / REQ name selection
* Auto-generated REQ IDs
* Talent selection via checkbox
* Rate details: Bill Rate, Standard Time, Overtime
* Individual PO → Only one talent
* Group PO → Two or more talents

---

## 🚀 Demo

### **Form States**

* **Empty Form** – Fresh PO creation
* **Filled Form Example**:

```
Client: TechNova Solutions Inc.
PO Type: Group PO
PO Number: PO-2024-001
Budget: $50,000 USD
Talents: 2 sections with multiple talents
```

* **Read-only View** – After submission

---

## 🛠️ Quick Start

### **Prerequisites**

* Node.js **v14+**
* npm **v6+**

### **Installation**

```bash
unzip purchase-order-app.zip
cd purchase-order-app
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm start
```

Open in browser:

```
http://localhost:3000
```

### **Available Scripts**

| Command         | Description              |
| --------------- | ------------------------ |
| `npm start`     | Starts dev server        |
| `npm test`      | Runs test suite          |
| `npm run build` | Creates production build |
| `npm run eject` | Eject from CRA           |

---

## 📁 Project Structure

```
purchase-order-app/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── PurchaseOrderForm.js
│   │   ├── TalentSection.js
│   │   └── ViewMode.js
│   ├── App.css
│   ├── App.js
│   ├── index.js
│   └── reportWebVitals.js
├── package.json
├── README.md
└── .gitignore
```

---

## 🧩 Components

### **PurchaseOrderForm.js**

Handles:

* Form state
* Validation
* Submission
* Talent section logic

### **TalentSection.js**

Reusable component for talent inputs.

Props:

* `index`
* `talent`
* `formData`
* `errors`
* `onChange`
* `onRemove`

### **ViewMode.js**

Displays submitted data in read-only format.

---

## ✅ Validation Rules

### **Purchase Order Details**

| Field       | Rules                          | Error Message                               |
| ----------- | ------------------------------ | ------------------------------------------- |
| Client      | Required                       | "Client Name is required"                   |
| PO Type     | Required                       | "Purchase Order Type is required"           |
| PO Number   | Required, Alphanumeric         | "Purchase Order Number is required"         |
| Received On | Required, Valid Date           | "Received On date is required"              |
| Email       | Required, Valid Format         | "Please enter a valid email address"        |
| PO Dates    | Start < End                    | "PO End Date must be after PO Start Date"   |
| Budget      | Required, Numeric (1–5 digits) | "Budget must be a number with max 5 digits" |

### **Talent Management**

| Requirement | Individual PO | Group PO  |
| ----------- | ------------- | --------- |
| Job Title   | Required      | Required  |
| REQ ID      | Required      | Required  |
| Talents     | Exactly 1     | Minimum 2 |

---

## 🔌 API Documentation

Currently uses **mock data**.

### **Mock Structure Example**

```javascript
const clients = ['TechNova Solutions Inc.', 'Digital Dynamics LLC'];
const jobTitles = ['Application Development', 'Business Administrator'];

const mockTalents = {
  'Application Development': [
    { id: 1, name: 'John Doe', email: 'john@example.com' }
  ]
};
```

### **API Integration Points**

Replace mocks with real APIs:

* Fetch Clients
* Fetch Job Titles
* Fetch Talents
* Submit PO (POST request)

---

## 🚀 Deployment

### **Build for Production**

```bash
npm run build
```

### **Host Options**

#### **Netlify**

* Drag & drop build folder
* Or connect GitHub repo

#### **Vercel**

```bash
npm install -g vercel
vercel --prod
```

#### **Static Hosting**

Upload build folder to any server.

---

## 🤝 Contributing

1. Fork repository
2. Create branch:

```bash
git checkout -b feature/amazing-feature
```

3. Commit:

```bash
git commit -m "Add amazing feature"
```

4. Push:

```bash
git push origin feature/amazing-feature
```

5. Submit PR

---

## 🐛 Troubleshooting

### **Port in use**

```bash
npx kill-port 3000
```

Or:

```bash
PORT=3001 npm start
```

### **Dependency issues**

```bash
rm -rf node_modules package-lock.json
npm install
```

### **Build errors**

```bash
npm update
npm ls
```

---

## 📞 Support

* Read this **README** first
* Open a GitHub Issue
* Contact the development team

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🏆 Acknowledgments

* React
* Bootstrap
* Font Awesome
* Create React App

---

<div align="center">

### 🎯 Ready to Manage Your Purchase Orders?

**Start Building • Explore Components • Validate Easily**

</div>
