const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product.route.js');
const Product = require('./models/product.model.js');
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// routes
app.use("/api/products", productRoutes);

app.get('/', (req, res) => {
    res.send("Hello from Node API Server");
});

mongoose.connect("mongodb+srv://ryanjwolver_db_user:XiZN4W8Bh05BbH2I@backenddb.w4wukov.mongodb.net/?appName=BackendDB&retryWrites=true&w=majority")
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    })
    .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
    });
