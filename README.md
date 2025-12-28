# Jesus Ministries Website

A full-stack MERN (MongoDB, Express, React, Node.js) application for Jesus Ministries.

## Initial Setup

1.  **Database**: Ensure MongoDB is running locally.
2.  **Backend**:
    ```bash
    cd server
    npm install
    npm run dev
    ```
3.  **Frontend**:
    ```bash
    cd client
    npm install
    npm run dev
    ```

## Admin Access

An admin account is created by running the seeder:
```bash
cd server
node seedAdmin.js
```

- **User**: admin
- **Pass**: password123

## Tech Stack

- **Frontend**: React (Vite), Vanilla CSS, React Router.
- **Backend**: Node.js, Express, Mongoose, JWT.
- **Database**: MongoDB.
