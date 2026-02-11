const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
    { id: 1, name: "Ali", age: 12 },
    { id: 2, name: "Vali", age: 15 }
];

let products = [
    { id: 1, title: "Mouse", price: 100 },
    { id: 2, title: "Keyboard", price: 200 }
];

app.get('/users', (req, res) => {
    let result = [...users];
    const { minAge, maxAge } = req.query;
    if (minAge) result = result.filter(u => u.age >= Number(minAge));
    if (maxAge) result = result.filter(u => u.age <= Number(maxAge));
    res.json(result);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
});

app.post('/users', (req, res) => {
    const { name, age } = req.body;
    if (!name || typeof name !== 'string' || !age || typeof age !== 'number') {
        return res.status(400).json({ error: "Invalid data" });
    }
    const newUser = { id: users.length + 1, name, age };
    users.push(newUser);
    res.status(201).json(newUser);
});

app.put('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "User not found" });
    const { name, age } = req.body;
    if (name) users[index].name = name;
    if (age) users[index].age = age;
    res.json(users[index]);
});

app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id));
    res.json({ message: "User deleted" });
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
});

app.post('/products', (req, res) => {
    const { title, price } = req.body;
    if (!title || !price) return res.status(400).json({ error: "Missing data" });
    const newProduct = { id: products.length + 1, title, price };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (req.body.title) product.title = req.body.title;
    if (req.body.price) product.price = req.body.price;
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id !== parseInt(req.params.id));
    res.json({ message: "Product deleted" });
});

app.get('/users/error', (req, res, next) => {
    next(new Error("User tech error"));
});

app.get('/products/error', (req, res, next) => {
    next(new Error("Product tech error"));
});

app.use((err, req, res, next) => {
    res.status(500).json({ status: "Error", message: err.message });
});

app.listen(PORT, () => console.log(`Server on port ${PORT}`));