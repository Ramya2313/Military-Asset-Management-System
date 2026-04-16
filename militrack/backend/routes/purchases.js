// routes/purchases.js
const router = require('express').Router();
const Asset = require('../models/asset');
const authorize = require('../middleware/auth');

router.post('/purchase', authorize(['Admin', 'Logistics Officer']), async (req, res) => {
    const { assetName, type, base, quantity } = req.body;

    try {
        // Find if asset already exists at that base
        let asset = await Asset.findOne({ assetName, base });

        if (asset) {
            asset.currentBalance += Number(quantity);
        } else {
            asset = new Asset({
                assetName,
                type,
                base,
                currentBalance: quantity,
                openingBalance: quantity
            });
        }

        await asset.save();
        res.status(201).json({ message: 'Purchase recorded successfully', asset });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;