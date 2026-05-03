const express = require('express');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/', function(req, res) {
    res.send('API is running');
});

app.use('/products', productRoutes);

app.use(function(err, req, res, next) {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, function() {
    console.log('Server is running on http://localhost:5000');
});
