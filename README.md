QT Global Software - Full-Stack Developer Practical Test

This repository contains my submission for the Full-Stack JavaScript Developer Practical Test at QT Global Software Ltd.
It implements a mini admin panel with a React frontend and a Node.js (Express) backend, meeting all the requirements outlined in the test brief.

🚀 Features
🧑‍💻 User Management (CRUD)

Full Create, Read, Update, and Delete functionality for users.
Each user record includes: id, email, role, status, createdAt, and signature.
Enforces a unique email constraint at the database level.
Robust backend validation and error handling for duplicates and invalid inputs.

💾 Persistent Storage

Uses SQLite for lightweight, persistent, and file-based data storage.
Database file automatically created on first run (/backend/database.sqlite).

🔐 End-to-End Cryptographic Verification

RSA-PSS (SHA-384) is used to sign each user’s email hash on creation.

The backend:
Generates a new RSA keypair on each server start to simulate key rotation.
Signs the SHA-384 hash of the email using the private key.

The frontend:

Fetches the server’s public key.
Verifies each signature using the Web Crypto API.
Displays a user only if the signature is valid, ensuring authenticity and integrity.

🧠 Protocol Buffers (Protobuf) API

/users/export endpoint returns all users serialized in Protobuf format.
Protobuf schema defined in /backend/proto/user.proto.

The frontend:

Fetches and decodes the Protobuf response using protobufjs.
Displays the decoded user list in a table.
Endpoint supports pagination via page and limit query parameters.

📊 User Creation Graph

A dynamic chart displays the number of users created per day over the last 7 days.
Implemented using Chart.js for clear visualization.

🧰 Tech Stack

Backend

Node.js (Express)
TypeScript
SQLite3
protobufjs
Node crypto module (RSA-PSS with SHA-384)

Frontend

React (TypeScript)
Web Crypto API
protobufjs
chart.js

Protocol
Protobuf (proto3 syntax)

📁 Project Structure
QT_Software_test/
├── backend/              # Express + SQLite + Crypto + Protobuf API
│   ├── src/
│   ├── proto/
│   │   └── user.proto
│   └── database.sqlite
├── frontend/             # React + Protobuf decoding + signature verification
└── README.md             # Documentation


⚙️ Setup & Run Instructions

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm

### 1. Clone the Repository

```bash
git clone https://github.com/jantar25/QT_Software_test.git
cd QT_Software_test
```

### 2. Backend Setup
The backend server runs on http://localhost:5000.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Run the server
npm run dev
# (or 'npm start' if you have a build step)
```
Note on Keys & Database:
The first time you run the server, a new SQLite database will be created at /backend/database.sqlite.
A new in-memory RSA keypair will be generated for signing.

### 3. Frontend Setup
The frontend app runs on http://localhost:3000.

```bash
# 1. Open a new terminal and navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Run the React app
npm run dev
# (or 'npm start')
```

Your browser should automatically open to http://localhost:3000 to view the admin panel.
There is a fake login page with the following credentials:
Username: admin,
Password: admin


Assumptions & Design Notes
As requested, here are a few notes on the implementation:

Crypto Implementation (RSA-PSS): The task specified signing a "hash of the user's email." My implementation uses the modern RSA-PSS (Probabilistic Signature Scheme) padding. This is done by passing the raw data to the signing/verification functions and specifying SHA-384 as the internal hash algorithm. This is more secure than the older PKCS1-v1_5 padding and is handled by:

Backend: crypto.sign() using crypto.constants.RSA_PKCS1_PSS_PADDING and a saltLength of 32.
Frontend: crypto.subtle.verify() using the { name: "RSA-PSS", saltLength: 32 } algorithm.

Dynamic Keypair (Simulated Key Rotation): The server intentionally generates a new RSA keypair in memory every time it starts. The keys are not saved to disk. This is done to simulate key rotation and test a critical security feature: when the server's key changes, the frontend will correctly identify that all old user signatures (created with the previous key) are now invalid, proving the verification logic is working.

Database Schema:

The signature is generated from the raw email string itself.
A UNIQUE constraint was added to the email column to enforce data integrity at the database level.