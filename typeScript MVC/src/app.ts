import express from "express";

import {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} from "./Controller/userController";

const app = express();

app.use(express.json());


// Test Route
app.get("/", (req, res) => {
    res.json({
        message: "API is working"
    });
});


// CREATE
app.post("/api/users", createUser);

// READ ALL
app.get("/api/users", getUsers);

// READ ONE
app.get("/api/users/:id", getUserById);

// UPDATE
app.put("/api/users/:id", updateUser);

// DELETE
app.delete("/api/users/:id", deleteUser);


export default app;