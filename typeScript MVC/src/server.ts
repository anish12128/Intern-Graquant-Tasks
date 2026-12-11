import app from "./app";
import pool from "./db";

const PORT = 3000;

pool.connect()
    .then(() => {
        console.log("PostgreSQL connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });