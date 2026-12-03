const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required.']
    },
    description: {
        type: String, 
        required: [true, 'Description is required']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0.01, 'Price too low']
    },
    category: {
        type: String,
        required: [true, 'Category is required']
    },
    inStock: {
        type: Boolean,
        default: true
    },
    tags: {
        type: [String]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

//compiles into model
const Product = mongoose.model('Product', schema);

//export it 
module.exports = Product;