# Hotel Payment Tracker

A simple hotel payment tracking application with a backend API and MongoDB database.

## Features

- Manage hotel payments
- Register guests / hotel entries
- REST API backend
- MongoDB integration
- CORS enabled for frontend access

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

```text
Hotel-Payment-Tracker-Fixed/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── ...
├── frontend/
│   └── ...
├── .gitignore
├── README.md
└── package.json
```

## Setup

1. Clone the repository
2. Open the project folder
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root or backend folder with:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hotel_payment_tracker
```

5. Start the server:

```bash
node backend/server.js
```

## API Endpoints

### Payments
- `GET /api/payments`
- `POST /api/payments`
- `GET /api/payments/:id`
- `PUT /api/payments/:id`
- `DELETE /api/payments/:id`

### Registrations
- `GET /api/registrations`
- `POST /api/registrations`
- `GET /api/registrations/:id`
- `PUT /api/registrations/:id`
- `DELETE /api/registrations/:id`

## Notes

- The app connects to MongoDB automatically on startup.
- If MongoDB is not running, the server will log a connection error.

## Local development boundary

This is a single-user demo. Use synthetic data. The API binds to 127.0.0.1, limits request sizes, rejects unrecognized origins and disables response caching. Start the backend and open http://127.0.0.1:5000/ for the bundled UI. Do not serve the repository root as a static site.

Do not expose this API through a public tunnel. An origin check does not authenticate users. Keep credentials in an untracked environment file.

## Payment totals

Use the search box on the payments page to narrow the table. **Download totals** writes counts and amounts by payment status to a CSV, excluding booking details and guest names. Use sample data only.

## Private operator mode

This project is for one trusted operator. Local development is loopback-only and uses demo data. Never expose development servers to the network.

For a private installation use Node 24 and set NODE_ENV=production, SITE_ORIGIN (exact HTTPS origin without a trailing slash), MONGO_URI (dedicated storage) and OPERATOR_KEY (at least 32 random URL-safe characters) at runtime on the backend. Keep secrets out of client builds, source control, logs and screenshots.

Require authentication at an HTTPS reverse proxy on the same host for every page and API. Replace any incoming X-Operator-Key with the server-side key after authenticating, send Host 127.0.0.1 to Express and preserve Origin. Disable caching and keep the backend on loopback. Forward the whole site to Express. Verify denied and authorized access before loading records. This is a record tracker, not a payment processor.

## Offline styling

The bundled utilities.css contains Tailwind CSS 3.4.19 (MIT license in the file) and original SVG line icons. No third-party script or web font is required. When adding utility classes, rebuild the Tailwind section with the Tailwind CLI using the content glob `./*.html,./js/*.js,./summary.js` and preserve the license and icon rules.
