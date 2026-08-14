# Hotel Payment Tracker - Lab 4

## Overview

Hotel Payment Tracker is a Hotel Staff Management Dashboard developed as part of the Web Application Development Lab. This lab extends the previous project by introducing comprehensive Payment Management with full CRUD operations, Dynamic Reports and Analytics dashboards powered by Local Storage data, and automatic updates when payment records change.

---

## Features

- Home Dashboard
- Customer Registration
- Payment Management with CRUD Operations
  - Create new payments
  - Read and display payments
  - Update existing payments
  - Delete payments
- Payment Search and Filter
- Dynamic Revenue Reports
- Dynamic Analytics Dashboard
- Monthly Revenue Tracking by Payment Date
- About Page
- Responsive Navigation Bar
- Form Validation
- Auto-generated Customer ID
- Auto-generated Temporary PIN
- Show/Hide PIN
- Local Storage API
- Responsive Design
- Real-time Dashboard Updates

---

## Registration Module

The Registration page allows hotel staff to register new customers.

### Form Controls Used

- Textbox
- Email Input
- Password (Temporary PIN)
- Date Picker
- File Upload
- Radio Buttons
- Dropdown Menu
- Textarea
- Button

### Functionalities

- Customer Registration
- Field Validation
- Auto-generated Customer ID
- Auto-generated Temporary PIN
- Temporary PIN Visibility Toggle
- Store Customer Data using Local Storage
- Display Registered Customers

---

## Payment Management Module

The Payment Management module allows staff to manage payment records with complete CRUD functionality.

### Form Controls Used

- Textbox (Customer Name)
- Number Input (Room, Amount)
- Date Picker (Payment Date)
- Dropdown Menu (Status)
- Button

### Functionalities

- Create Payments (Add new payment records)
- Read Payments (Display all payments with search and filter)
- Update Payments (Edit existing payment records)
- Delete Payments (Remove payment records)
- Search by Customer Name
- Filter by Payment Status (All, Paid, Pending)
- Dynamic Summary Cards (Total Revenue, Paid Count, Pending Count)
- Store Payment Data using Local Storage
- Real-time Updates

---

## Reports Module

The Reports page displays comprehensive payment statistics and monthly revenue breakdown.

### Features

- Total Revenue from all payments
- Paid Payment Count
- Pending Payment Count
- Unique Customers Count
- Monthly Revenue Table (grouped by actual payment date)
- Payment Status Progress Bars
- All data generated dynamically from Local Storage

---

## Analytics Module

The Analytics Dashboard provides visual insights into payment operations.

### Features

- Paid Payments Count
- Pending Payments Count
- Total Revenue
- Unique Customers Count
- Monthly Revenue Chart (bar chart based on payment dates)
- Recent Payment Activity
- All data auto-updates when payment records change

---

## Registration Module

The Registration page allows hotel staff to register new customers.

### Form Controls Used

- Textbox
- Email Input
- Password (Temporary PIN)
- Date Picker
- File Upload
- Radio Buttons
- Dropdown Menu
- Textarea
- Button

### Functionalities

- Customer Registration
- Field Validation
- Auto-generated Customer ID
- Auto-generated Temporary PIN
- Temporary PIN Visibility Toggle
- Store Customer Data using Local Storage
- Display Registered Customers

---

## Technologies Used

- HTML5
- CSS3
- Tailwind CSS (CDN)
- JavaScript (ES6)
- Font Awesome
- Google Fonts

---

## HTML5 APIs Used

- Local Storage API

---

## Project Structure

```text
Hotel-Payment-Tracker-Lab4/

├── css/
│   └── style.css
│
├── image/
│   └── hotel.jpg
│
├── js/
│   ├── payments.js
│   ├── registration.js
│   └── helper.js
│
├── index.html
├── registration.html
├── payments.html
├── reports.html
├── analytics.html
├── about.html
└── README.md
```

---

## Academic Information

**Course:** Web Application Development Lab

**Lab:** Lab 4 – Payment Management with CRUD and Dynamic Reports

---

## Author

**Barun Mazumder**