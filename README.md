# 💰 Expense Tracker

A full-stack expense tracking application built with React, Node.js, Express, and MariaDB.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18-green.svg)

## Features

- 🔐 User authentication (JWT)
- 📊 Dashboard with spending insights and charts
- ➕ Add, edit, and delete expenses
- 🏷️ Categorize expenses (food, transport, entertainment, etc.)
- 📅 Filter by date range and category
- 📈 Monthly spending breakdown with visual charts
- 📱 Fully responsive design

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | React 18, Vite, Tailwind CSS, Recharts |
| Backend    | Node.js, Express            |
| Database   | MariaDB                     |
| Auth       | JWT (JSON Web Tokens)       |
| ORM        | Sequelize                   |

## Getting Started

### Prerequisites

- Node.js >= 18
- MariaDB installed and running (or use Docker)
- npm or yarn

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/expense-tracker.git
cd expense-tracker
```

### 2. Set up the database

**Option A: Docker (recommended)**
```bash
docker-compose up -d
```

**Option B: Manual**
```sql
CREATE DATABASE expense_tracker;
CREATE USER 'expense_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON expense_tracker.* TO 'expense_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Configure environment variables

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
# Edit server/.env with your database credentials
```

### 4. Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 5. Run the app

```bash
# Terminal 1 — Server
cd server && npm run dev

# Terminal 2 — Client
cd client && npm run dev
```

The client runs on `http://localhost:5173` and the API on `http://localhost:5000`.

## API Endpoints

### Auth
| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login & get token   |
| GET    | `/api/auth/me`       | Get current user    |

### Expenses
| Method | Endpoint              | Description            |
|--------|-----------------------|------------------------|
| GET    | `/api/expenses`       | Get all user expenses  |
| POST   | `/api/expenses`       | Create a new expense   |
| PUT    | `/api/expenses/:id`   | Update an expense      |
| DELETE | `/api/expenses/:id`   | Delete an expense      |
| GET    | `/api/expenses/stats` | Get spending statistics |

## Project Structure

```
expense-tracker/
├── client/                # React frontend
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # Auth context provider
│   │   ├── pages/         # Page components
│   │   └── App.jsx
│   └── package.json
├── server/                # Express backend
│   ├── config/            # Database configuration
│   ├── middleware/         # Auth middleware
│   ├── models/            # Sequelize models
│   ├── routes/            # API routes
│   └── server.js
├── docker-compose.yml
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
