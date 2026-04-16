// backend/routes/assignments.js
const router = require('express').Router();
const Asset = require('../models/asset');

router.post('/assign', async (req, res) => {
    const { assetId, quantity, actionType } = req.body;
    try {
        const asset = await Asset.findById(assetId);
        if (!asset) return res.status(404).json({ message: "Asset not found" });

        if (actionType === 'assign') {
            asset.currentBalance -= Number(quantity);
            asset.assigned += Number(quantity);
        } else {
            asset.currentBalance -= Number(quantity);
            asset.expended += Number(quantity);
        }

        await asset.save();
        res.json({ message: "Update successful", asset });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;