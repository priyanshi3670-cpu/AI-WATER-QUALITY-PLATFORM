# Water Quality Intelligence Platform

This project is a full-stack web application for monitoring water quality using AI-powered predictions.

## Frontend

The frontend is a React application built with Vite and styled with Tailwind CSS.

### To run the frontend:

1.  Navigate to the `frontend` directory: `cd water-quality-platform/frontend`
2.  Install the dependencies: `npm install`
3.  Start the development server: `npm run dev`

The frontend will be available at `http://localhost:5173`.

## Backend

The backend is a Node.js application using the Express framework and MongoDB for the database.

### To run the backend:

1.  Navigate to the `backend` directory: `cd water-quality-platform/backend`
2.  Install the dependencies: `npm install`
3.  Make sure you have a MongoDB instance running and update the `MONGO_URI` in the `.env` file.
4.  Start the development server: `npm start`

The backend will be available at `http://localhost:5000`.

### Seeding the database

To populate the database with some dummy data, you can use the seed script.

1.  Navigate to the `backend` directory.
2.  Run the seed script: `npm run seed`

This will create an admin user (admin@water.com, password: adminpassword), three sensors, and generate 50 water readings for each sensor.
