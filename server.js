const express = require('express');

const app = express();

app.use(express.json());


//In-memory storage
let products = [
    { id: 1, name: "Samsung Galaxy S21", price: 799 },
    { id: 2, name: "Apple iPhone 13", price: 999 },
    { id: 3, name: "Google Pixel 6", price: 599 }
];
let nextId = 4;         // Next ID for new products

const PORT = 3000;

//First route 
app.get('/', (req, res) => {
  res.send('Welcome to the Product CRUD API');
});



// create a product
app.post('/products', (req, res) => {
    const newProduct = {
        id: nextId++,
        name: req.body.name,
        price: req.body.price
    };

    products.push(newProduct);
    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
});



//Get all products
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

// Get one product by ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) {
        return res.status(404).json({ 
            message: 'Product not found' 
        });
    }
    res.status(200).json(product);
});


// Update a product
app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    product.name = req.body.name || product.name;
    product.price = req.body.price ?? product.price;

    res.status(200).json({
        message: 'Product updated successfully',
        product
    });
});


// Delete a product
app.delete('/products/:id', (req, res) => {
    const productIndex = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(productIndex, 1);

    res.status(200).json({
        message: 'Product deleted successfully'
    });
});



//start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 
