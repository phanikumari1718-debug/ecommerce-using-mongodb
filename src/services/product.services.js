const productModel = require('../models/product.model');

const createProduct = async (productData) => {
    if (!productData.name) {
        throw new Error('Product name is required');
    }
    if (productData.price === undefined || productData.price < 0) {
        throw new Error('Product price must be a non-negative number');
    }
    return await productModel.createProduct(productData);
};

const getAllProducts = async () => {
    return await productModel.getAllProducts();
};

const getProductById = async (id) => {
    return await productModel.getProductById(id);
};

const updateProduct = async (id, updateData) => {
    return await productModel.updateProduct(id, updateData);
};

const deleteProduct = async (id) => {
    return await productModel.deleteProduct(id);
};

module.exports = { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct };
