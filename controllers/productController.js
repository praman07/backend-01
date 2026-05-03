let products = [];
let currentId = 1;

function getProducts(req, res) {
    res.status(200).json(products);
}

function getProductById(req, res) {
    const id = parseInt(req.params.id);
    let foundProduct = null;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            foundProduct = products[i];
            break;
        }
    }

    if (foundProduct === null) {
        return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(foundProduct);
}

function createProduct(req, res) {
    const name = req.body.name;
    const price = req.body.price;
    const description = req.body.description;
    const category = req.body.category;
    const stock = req.body.stock;

    if (name === undefined || price === undefined) {
        return res.status(400).json({ message: 'Name and price are required' });
    }

    const newProduct = {
        id: currentId,
        name: name,
        price: price,
        description: description || '',
        category: category || '',
        stock: stock || 0,
        createdAt: new Date()
    };

    currentId = currentId + 1;
    products.push(newProduct);
    
    res.status(201).json(newProduct);
}

function updateProduct(req, res) {
    const id = parseInt(req.params.id);
    let foundIndex = -1;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    if (req.body.name !== undefined) {
        products[foundIndex].name = req.body.name;
    }
    if (req.body.price !== undefined) {
        products[foundIndex].price = req.body.price;
    }
    if (req.body.description !== undefined) {
        products[foundIndex].description = req.body.description;
    }
    if (req.body.category !== undefined) {
        products[foundIndex].category = req.body.category;
    }
    if (req.body.stock !== undefined) {
        products[foundIndex].stock = req.body.stock;
    }

    res.status(200).json(products[foundIndex]);
}

function deleteProduct(req, res) {
    const id = parseInt(req.params.id);
    let foundIndex = -1;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    products.splice(foundIndex, 1);

    res.status(200).json({ message: 'Product deleted successfully' });
}

module.exports = {
    getProducts: getProducts,
    getProductById: getProductById,
    createProduct: createProduct,
    updateProduct: updateProduct,
    deleteProduct: deleteProduct
};
