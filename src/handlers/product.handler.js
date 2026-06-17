const productService = require('../services/product.services');

const createProduct = async (req, res) => {
    try {
        const productData = req.body;
        const result = await productService.createProduct(productData);
        res.status(201).json(result);
    }   
    catch (error) {
        res.status(400).json({ error: error.message });
    }   
};

const getAllProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        res.status(200).json(products);
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json(product);
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const result = await productService.updateProduct(id, updateData);
        if (result.matchedCount === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json({ message: 'Product updated successfully' });
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await productService.deleteProduct(id);
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    }   
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

module.exports = { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct };
