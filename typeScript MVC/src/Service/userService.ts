import {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} from "../Model/userModel";

import {
    CreateUserDto,
    UpdateUserDto
} from "../DTO/userDto";

export const createUserService = async (dto: CreateUserDto) => {
    return await createUser(dto.name, dto.email);
};

export const getUsersService = async () => {
    return await getUsers();
};

export const getUserByIdService = async (id: number) => {
    return await getUserById(id);
};

export const updateUserService = async (
    id: number,
    dto: UpdateUserDto
) => {
    return await updateUser(id, dto.name, dto.email);
};

export const deleteUserService = async (id: number) => {
    return await deleteUser(id);
};