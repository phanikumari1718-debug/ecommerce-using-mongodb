const { ObjectId } = require('mongodb');
const { getdb } = require('../config/db');

const productCollection = () => {
    return getdb().collection('products');
};

const createProduct = async (productData) => {
    return await productCollection().insertOne(productData);
};

const getAllProducts = async () => {
    return await productCollection().find({}).toArray();
};

const getProductById = async (id) => {
    return await productCollection().findOne({ _id: new ObjectId(id) });
};

const updateProduct = async (id, updateData) => {
    return await productCollection().updateOne({ _id: new ObjectId(id) }, { $set: updateData });
};

const deleteProduct = async (id) => {
    return await productCollection().deleteOne({ _id: new ObjectId(id) });
};

module.exports = { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct };
