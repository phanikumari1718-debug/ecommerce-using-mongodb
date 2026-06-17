const userModel=require('../models/user.model');

const createUser=async(userData)=>{
    if(!userData.name){
        throw new Error('User name is required');
    }
    return await userModel.createUser(userData);
};

const getAllUsers=async()=>{
    return await userModel.getAllUsers();
};

const getUserById=async(id)=>{
    return await userModel.getUserById(id);
};

const updateUser=async(id,updateData)=>{
    return await userModel.updateUser(id,updateData);
};

const deleteUser=async(id)=>{
    return await userModel.deleteUser(id);
};  

module.exports={createUser,getAllUsers,getUserById,updateUser,deleteUser};