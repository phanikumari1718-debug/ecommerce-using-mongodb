const express = require('express');
const userRoutes = require('./routes/user.routes');
const productRoutes = require('./routes/product.routes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the MongoDB CRUD API',
        endpoints: {
            users: '/users',
            products: '/products'
        }
    });
});

app.use('/users', userRoutes);
app.use('/products', productRoutes);

module.exports = app;