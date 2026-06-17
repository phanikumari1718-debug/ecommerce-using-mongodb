const userService = require('../services/user.services');

const createUser = async (req, res) => {
    try {
        const userData = req.body;
        const result = await userService.createUser(userData);
        res.status(201).json(result);
    }   
    catch (error) {
        res.status(400).json({ error: error.message });
    }   
};

const getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userService.getUserById(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json(user);
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const result = await userService.updateUser(id, updateData);
        if (result.matchedCount === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ message: 'User updated successfully' });
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await userService.deleteUser(id);
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };