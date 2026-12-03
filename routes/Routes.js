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

//export it
module.exports = router;