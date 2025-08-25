    const express = require('express');
    const app = express();
    const port = 3000;

    // Middleware to parse JSON request bodies
    app.use(express.json());

    // Sample data (in a real application, this would come from a database)
    let items = [
        { id: 1, name: 'Item A' },
        { id: 2, name: 'Item B' }
    ];
    app.get('/', (req, res) => {
	res.send("Home page")
    });    
// GET all items
    app.get('/items', (req, res) => {
        res.json(items);
    });

    // GET a specific item by ID
    app.get('/items/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const item = items.find(item => item.id === id);
        if (item) {
            res.json(item);
        } else {
            res.status(404).send('Item not found');
        }
    });

    // POST (create) a new item
    app.post('/items', (req, res) => {
        const newItem = {
            id: items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1,
            name: req.body.name
        };
        items.push(newItem);
        res.status(201).json(newItem); // 201 Created status
    });

    // PUT (update) an item by ID
    app.put('/items/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const itemIndex = items.findIndex(item => item.id === id);
        if (itemIndex !== -1) {
            items[itemIndex].name = req.body.name || items[itemIndex].name;
            res.json(items[itemIndex]);
        } else {
            res.status(404).send('Item not found');
        }
    });

    // DELETE an item by ID
    app.delete('/items/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const initialLength = items.length;
        items = items.filter(item => item.id !== id);
        if (items.length < initialLength) {
            res.status(204).send(); // 204 No Content status
        } else {
            res.status(404).send('Item not found');
        }
    });

    // Start the server
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });

