# HotelPay · Express and MongoDB

**How does a browser ledger stay consistent after a page reload?** The full-stack Lab 4 exercise connects the reception desk’s guest register, payments and reports to a persistent database. It keeps the interface in plain HTML, CSS and JavaScript.

<a href="docs/review/desktop.webp"><img width="75%" src="docs/review/desktop.webp" alt="Guest ledger with paid and pending sample transactions"></a> <a href="docs/review/mobile.webp"><img width="22%" src="docs/review/mobile.webp" alt="Guest ledger with paid and pending sample transactions on a phone"></a>

*Fictional payment records in a local browser demo · [Desktop](docs/review/desktop.webp) · [Mobile](docs/review/mobile.webp)*

## How it works

Express serves the pages and the `/api/payments` and `/api/registrations` routes. Mongoose persists both collections. The client computes the current selection and downloads totals.

**Collected revenue** includes Paid rows only. **Pending** is the outstanding balance. **Billed** is the sum of the two. This project records payments and does not process money.

## Run locally

Use Node.js 24, npm and a local MongoDB 8 instance on loopback. Start with a **fresh, dedicated database**. The commands use a POSIX shell from the repository root. On PowerShell, set the same variables in the API process environment. The example URI contains no credentials.

```sh
cd backend
npm ci
export MONGO_URI=mongodb://127.0.0.1:27017/review_fsd_lab4
npm start
```

Open `http://127.0.0.1:5000/payments.html`. Express serves the existing HTML and JavaScript directly. A separate frontend dev server is unnecessary.

## Try it and verify

1. Open Payments. Record ₹600 as Paid and ₹350 as Pending for two fictional guests.
2. Check ₹950 billed and ₹600 collected. Select Pending. The matching balance should be ₹350 and collected revenue should be zero.
3. Clear filters. Search for a missing guest to check the empty state, then restore the full ledger.

## Access and recovery

Use synthetic data on loopback. Development access is unauthenticated. The private HTTPS configuration supports a single trusted operator. Keep the database private. Follow the [operations guide](OPERATIONS.md) for HTTPS, secret separation, encrypted archives, restore drills and an optional backup timer. Run `python ops/test_backup.py` after installing the recovery dependencies. No live service or backup schedule is enabled by this repository.

**Next step** · Add integration tests for concurrent edits to the same charge.

### Media and license

The screenshots show this project running locally. The bundled utilities include Tailwind CSS 3.4.19 under MIT with its notice in the CSS and original line icons. Dependencies retain their own licenses. No standalone project license is included. Ask the author before redistribution.
