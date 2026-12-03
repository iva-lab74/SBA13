const express = require('express');

const router = express.Router();

//models
const Product = require('../models/Product');

//post route
router.post('/', async (req, res) => {
    //catch the errors beforehand
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

//fetching a product by its id
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }

});


//PUT (update a product)
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }

});

//delete a product 
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json({ message: 'Product deleted' });
    } catch (eror) {
        res.status(400).json({ error: error.message });
    }
});

//listing everything , with filtering by category query sting price
router.get('/', async (req, res) => {
    try {
        const { category, minPrice, maxPrice, sortBy, page, limit } = req.query;
        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) {
                filter.price.$gte = Number(minPrice);
            }
            if (maxPrice) {
                filter.price.$lte = Number(maxPrice);
            }
        }
        const sort = {};
        if (sortBy === 'price_asc') {
            sort.price = 1;
        }
        if (sortBy === 'price_desc') {
            sort.price = -1;
        }

        const pageNum = Number(page) || 1;
        const limitNum = Number(limit) || 10;
        const skip = (pageNum - 1) * limitNum;


        const products = await (await Product.find(filter)).sort(sort).skip(skip).limit(limitNum);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});




//export it
module.exports = router;