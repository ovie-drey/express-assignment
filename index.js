const express = require("express");
const bodyParser = require("body-parser");

const PORT = 3000;

const app = express();
app.use(bodyParser.json());

let groceries = [];

app.post("/groceries", (req, res) => {
    const { storeName, goods, unitPrice, quantity } = req.body;
    const qtyNumber = parseFloat(quantity) || 0;
    const priceNumber = parseFloat(unitPrice) || 0;
    const totalPrice = qtyNumber * priceNumber;
    const isAvailable = qtyNumber > 0;

    const grocery = {
        storeName,
        goods,
        unitPrice: priceNumber.toFixed(2),
        quantity,
        totalPrice: totalPrice.toFixed(2),
        isAvailable
    };

    groceries.push(grocery);
    res.status(201).json(grocery);
});

app.get("/groceries", (req, res) => {
    res.json(groceries);
});

app.get("/groceries/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (id >= 0 && id < groceries.length) {
        res.json(groceries[id]);
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

app.put("/groceries/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (id >= 0 && id < groceries.length) {
        const { storeName, goods, unitPrice, quantity } = req.body;
        const qtyNumber = parseFloat(quantity) || 0;
        const priceNumber = parseFloat(unitPrice) || 0;
        const totalPrice = qtyNumber * priceNumber;
        const isAvailable = qtyNumber > 0;

        groceries[id] = {
            storeName,
            goods,
            unitPrice: priceNumber.toFixed(2),
            quantity,
            totalPrice: totalPrice.toFixed(2),
            isAvailable
        };
        res.json(groceries[id]);
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

app.delete("/groceries/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (id >= 0 && id < groceries.length) {
        groceries.splice(id, 1);
        res.json({ message: "Item deleted" });
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});