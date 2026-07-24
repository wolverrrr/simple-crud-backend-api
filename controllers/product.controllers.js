const Product = require('../models/product.model.js');

// controller function
const getProducts = async (req, res) => {
         try {
            const products = await Product.find();
            res.status(200).json(products);
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: "An error occurred while fetching products"});
        }
}

const getProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "An error occurred while fetching the product" });
    }
};

const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "An error occurred while creating the product" });
    }
};

const updateProduct = async (req, res) => {
    try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }
    
    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);
} catch (error) {
    console.log(error);
    res.status(500).json({ error: "An error occurred while updating the product" });
}
};

const deleteProduct = async (req, res) => {
    try {
            const { id } = req.params;
            
            const product = await Product.findByIdAndDelete(id);
    
            if (!product) {
                return res.status(404).json({ error: "Product not found" });
            }
    
            res.status(200).json({ message: "Product deleted successfully" });
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: "An error occurred while deleting the product" });
        }
    };

const deleteAllProducts = async (req, res) => {
    try {
            const result = await Product.deleteMany({});
            if (result.deletedCount === 0) {
                res.status(200).json({ message: "There are no products to delete" });
            }
            else if (result.deletedCount === 1) {
                res.status(200).json({ message: "1 product deleted successfully" });
            } else {
                res.status(200).json({ message: `${result.deletedCount} products deleted successfully` });
            }

        } catch (error) {
            console.log(error);
            res.status(500).json({ error: "An error occurred while deleting all products" });
        }
    };

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    deleteAllProducts
}