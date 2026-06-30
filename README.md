# Mini CRM Application - MERN Stack

Beginner-friendly portfolio CRM built with React Vite, Material UI, Express, MongoDB, Mongoose, JWT, bcrypt, Axios, dotenv, and CORS.

## Features

- User signup and signin
- JWT authentication stored in localStorage
- Password hashing with bcrypt
- Show/hide password
- Protected routes and logout
- Add, view, edit, delete leads
- Search leads by name
- Filter leads by status
- Simple pagination
- Soft delete using isDeleted
- Responsive Material UI interface
- Loading spinner, success alerts, and error alerts

## Open In VS Code

1. Open VS Code.
2. Click File > Open Folder.
3. Select the mini-crm folder.
4. Open two terminals in VS Code.

## Run Backend

	cd server
	npm install
	copy .env.example .env
	npm run dev

Edit server/.env if needed:

	PORT=5000
	MONGO_URI=mongodb://127.0.0.1:27017/mini_crm
	JWT_SECRET=replace_this_with_a_long_secret_key
	CLIENT_URL=http://localhost:5173

## Run Frontend

	cd client
	npm install
	npm run dev

Open http://localhost:5173

## Deploy

Backend: deploy the server folder on Render or Railway. Add MONGO_URI, JWT_SECRET, and CLIENT_URL environment variables.

Frontend: deploy the client folder on Netlify or Vercel. Add VITE_API_URL=https://your-backend-url/api.
