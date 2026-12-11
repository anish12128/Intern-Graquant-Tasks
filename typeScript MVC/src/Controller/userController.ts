import { Request, Response } from "express";

import {
    createUserService,
    getUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService
} from "../Service/userService";

import {
    CreateUserDto,
    UpdateUserDto
} from "../DTO/userDto";


// CREATE
export const createUser = async (req: Request, res: Response) => {
    try {
        const dto: CreateUserDto = req.body;

        const user = await createUserService(dto);

        res.status(201).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Failed to create user"
        });
    }
};


// READ ALL
export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await getUsersService();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get users"
        });
    }
};


// READ ONE
export const getUserById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const user = await getUserByIdService(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get user"
        });
    }
};


// UPDATE
export const updateUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const dto: UpdateUserDto = req.body;

        const user = await updateUserService(id, dto);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Failed to update user"
        });
    }
};


// DELETE
export const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const user = await deleteUserService(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete user"
        });
    }
};