# Deploying MERN Stack to Vercel

This guide explains how to deploy your **fullstack E-commerce application** to Vercel. Since you have a `backend` and `client` folder, the best practice is to deploy them as **two separate projects** on Vercel linked by environment variables.

## Prerequisites
- A Vercel account (https://vercel.com/signup).
- Your code pushed to GitHub.

---

## Part 1: Deploy Backend

1. **Log in to Vercel** and click **"Add New..."** -> **"Project"**.
2. **Import** your GitHub repository.
3. **Configure Project**:
   - **Project Name**: `ecommerce-backend` (or similar).
   - **Root Directory**: Click "Edit" and select `backend`.
   - **Framework Preset**: Vercel should automatically detect "Other" or "Node.js". If asked, select "Other".
   - **Build Command**: Leave empty (Default).
   - **Output Directory**: Leave empty (Default).
4. **Environment Variables**:
   Add the following variables (copy values from your local `.env`):
   - `MONGO_URI`: Your MongoDB Connection String.
   - `JWT_SECRET`: Your secret key for authentication.
5. Click **Deploy**.
6. Once deployed, note down the **Domains** URL (e.g., `https://your-project-backend.vercel.app`).
   - Test it by visiting `https://your-project-backend.vercel.app/`. If successful, you should see "API is running...".

---

## Part 2: Deploy Client (Frontend)

1. Go back to Vercel Dashboard.
2. Click **"Add New..."** -> **"Project"**.
3. **Import** the *same* GitHub repository again.
4. **Configure Project**:
   - **Project Name**: `ecommerce-client` (or similar).
   - **Root Directory**: Click "Edit" and select `client`.
   - **Framework Preset**: Vercel should automatically detect **Vite**.
   - **Build Command**: `vite build` (Default).
   - **Output Directory**: `dist` (Default).
5. **Environment Variables**:
   Add the following variables:
   - `VITE_API_URL`: The URL of your backend + `/api`.
     - Example: `https://your-project-backend.vercel.app/api`
   - `VITE_IMG_URL`: The URL of your backend + `/uploads/`.
     - Example: `https://your-project-backend.vercel.app/uploads/`
6. Click **Deploy**.

---

## ⚠️ Important Note on File Uploads
You are currently using local file storage (saving images to the `uploads/` folder).
**On Vercel (and most serverless platforms), the filesystem is ephemeral.**
- This means images uploaded by users **will disappear** when the server restarts or redeploys.
- Pre-uploaded images that you pushed to GitHub *will* work.
- **Solution**: For a production app, you should update your backend to upload images to a cloud service like **Cloudinary` or **AWS S3** instead of the local disk.

## Summary
- **Backend URL**: `https://your-backend.vercel.app`
- **Frontend URL**: `https://your-client.vercel.app`
