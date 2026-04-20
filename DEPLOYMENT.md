# Deployment and Setup Guide

This guide explains how to run your Disney Park backend API locally and how to deploy it to the internet.

## 1. Local Development Setup

To run this backend on your computer, you need to install Node.js.

### Prerequisites:
1. **Node.js**: Download and install the latest LTS version from [nodejs.org](https://nodejs.org/).
2. **MongoDB**: You need a MongoDB database. The easiest way is to create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
   - Once your cluster is created, get your connection string (it looks like `mongodb+srv://...`).

### Running the Server:
1. Open your terminal or command prompt.
2. Navigate into the `backend` folder:
   ```bash
   cd "desktop/disney park/backend"
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the `backend` folder (you can copy `.env.example`) and fill in your details:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   ADMIN_SECRET_KEY=create_a_secure_password_for_your_admin_dashboard
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
6. The backend API is now running at `http://localhost:5000`.

---

## 2. Production Deployment

To make the backend available on the internet (so your real website can use it), you need to host it. **Render** (render.com) or **Railway** (railway.app) are excellent free/cheap options.

### Deploying to Render (Recommended Free Option):
1. Create a GitHub repository and push your `backend` folder code to it.
2. Create an account on [Render](https://render.com/).
3. Click **New +** and select **Web Service**.
4. Connect your GitHub account and select your repository.
5. In the configuration:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Scroll down to **Environment Variables** and add:
   - `MONGODB_URI` (your Mongo Atlas string)
   - `ADMIN_SECRET_KEY` (your secure password)
   - `NODE_ENV` = `production`
7. Click **Create Web Service**. 
8. Render will provide you with a live URL (e.g., `https://disneypark-backend.onrender.com`).

### Updating the Frontend:
Once your backend is live, you must update `disney.html` and `admin.html` to point to the real URL instead of `http://localhost:5000`. Just search the HTML files for `http://localhost:5000` and replace it with your newly generated Render URL.
