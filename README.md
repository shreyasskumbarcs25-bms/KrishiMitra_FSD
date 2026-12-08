# KrishiMitra AI — Smart Farming Dashboard

Full-stack agricultural AI application with React (Vite) frontend and Node.js (Express) backend. Designed to assist farmers with crop recommendations, weather insights, disease detection, and smart farm management.

## Project Features

- Smart farming dashboard with interactive UI
- Crop recommendation engine based on farm data
- Weather information and forecasting
- Disease detection with image upload
- AI assistant for farming queries
- Health check endpoint for backend monitoring
- Responsive design with React components and CSS styles

## Technologies Used

### Frontend
- React 18.3.0
- Vite 5.4.0
- React Router DOM 6.25.0
- Lucide React (icons)
- CSS modules and global styles

### Backend
- Node.js
- Express 4.19.2
- CORS 2.8.5
- dotenv 16.4.5
- Mongoose (MongoDB)
- ES modules (`type: "module"`)

## Project Folder Structure

```
TEST FSD SHREYAS/
├── .vscode/                    VS Code settings
├── backend/                    Express API server
│   ├── src/
│   │   ├── config/             Environment config (env.js)
│   │   ├── controllers/        Request handlers
│   │   ├── middleware/         Error handling / not found
│   │   ├── routes/             API endpoints
│   │   ├── services/           Service layer (demo data)
│   │   ├── models/             Data models (future DB)
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example            Environment template
│   ├── package.json
│   └── package-lock.json
├── frontend/                   React + Vite frontend
│   ├── public/
│   │   └── images/             Crop images (rice, tomato, wheat, fallback)
│   ├── src/
│   │   ├── components/         React UI components
│   │   ├── pages/              Route pages
│   │   ├── services/           API/demo services
│   │   ├── styles/             CSS files
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
├── output/                     Generated files (excluded from Git)
├── kilo settings/              Kilo configuration
├── .gitignore
├── package-lock.json           Root lock file
├── README.md
└── TEST FSD SHREYAS.rar        Archive (excluded from Git)
```

## Installation

Clone the repository and install dependencies for both frontend and backend:

```bash
git clone https://github.com/YOUR_USERNAME/KrishiMitra.git
cd KrishiMitra
```

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Backend

```bash
cd backend
npm start
```

The server runs on `http://localhost:5000` by default.

### Frontend

```bash
cd frontend
npm run dev
```

The development server runs on `http://localhost:3000` with `open: true` and proxy configured for `/api` to `localhost:5000`.

### Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` (backend) | Start with file watching (`node --watch`) |
| `npm start` (backend) | Start production server |
| `npm run dev` (frontend) | Start Vite dev server |
| `npm run build` (frontend) | Build for production |
| `npm run preview` (frontend) | Preview production build |

### Health Check

```bash
curl http://localhost:5000/api/health
```

Expected response:

```json
{"status":"healthy","service":"KrishiMitra AI backend","timestamp":"..."}
```

## Environment Variable Setup

Both backend and frontend use environment variables where applicable.

1. Copy the example template in the backend folder:

```bash
cd backend
cp .env.example .env
```

2. Edit `.env` with your local settings (do not commit this file):

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

The `.env` file is excluded from Git. Only `.env.example` is committed.

The frontend does not require a `.env` file for current functionality.

## MongoDB Setup

Recommendation inputs and results are saved in MongoDB and shown on the History page. Create a MongoDB Atlas cluster, add a database user, and allow your current IP address in Network Access. Copy the connection URI from Atlas and keep it private.

1. Copy `backend/.env.example` to `backend/.env`.
2. Replace the `MONGODB_URI` placeholder in `backend/.env` with the URI from Atlas. Keep the database name `krishimitra` in the path, or use another database name if desired.
3. Do not commit or send `backend/.env`; it contains your database password.
4. Install backend dependencies with `npm install` in `backend`.
5. Start the backend and frontend in separate terminals. Check `http://localhost:5000/api/health`; the response should include `"database":"connected"`.

The History page stores records under a random ID held in the browser's local storage. This separates browser histories for the demo, but it is not account authentication. Add login and server-verified user accounts before using this design for private data across multiple users. The database connection string is not included in the repository.

### Government crop guidance data

The crop guidance lives in MongoDB collection `officialcropguidances`. After MongoDB is connected, run this once from `backend` to load or refresh the source records:

```bash
npm run seed:crop-guidance
```

The seeder is repeatable and only updates its own ICAR 2025 source records. The current data has 13 crop guidance entries from the Karnataka section of the ICAR Kharif Agro-Advisory. Some entries apply across the Karnataka section; onion and sugarcane are restricted to the districts named in that source. This source does not contain a complete district-by-district crop matrix.

Soil pH ranges are general TNAU crop references, not Karnataka field validation. NPK soil classes are broad national categories and depend on the test methods shown on the soil report. Crop fertilizer rates are not soil NPK suitability cutoffs, so NPK values do not filter the crop list.

Run the coverage checks from `backend` with:

```bash
npm run test:crop-guidance
```

## Instructions for Teammates

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/KrishiMitra.git
cd KrishiMitra
```

2. Install dependencies:

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

3. Configure environment variables:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your local values.

4. Start the backend:

```bash
cd backend
npm start
```

5. Start the frontend (in a new terminal):

```bash
cd frontend
npm run dev
```

6. Access the application at `http://localhost:3000` (frontend) and `http://localhost:5000` (API).

## Development Notes

- The Vite development server (`frontend/vite.config.js`) is configured with `base: './'`.
- The proxy is configured in `vite.config.js` server settings for `/api`.
- Remaining production work: database integration, real AI service connections, user authentication, and weather/image analysis endpoints.

## Git Ignore Notes

Excluded from Git:
- All `node_modules/` folders
- All `dist/` and build folders
- `.env` and `.env.*` files (except `.env.example`)
- Log files (`*.log`)
- Generated `output/` folder
- Archive files (`*.rar`, `*.zip`)

Included in Git:
- Source code (`frontend/src/`, `backend/src/`)
- Configuration (`package.json`, `vite.config.js`, `.vscode/`)
- Assets (`frontend/public/images/`)
- Lock files (`package-lock.json`)
- `.env.example` templates
