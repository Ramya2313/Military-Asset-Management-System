const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
    assetName: String,
    type: String, // Vehicle, Weapon, Ammo
    base: String,
    openingBalance: Number,
    currentBalance: Number,
    assigned: { type: Number, default: 0 },
    expended: { type: Number, default: 0 }
});

module.exports = mongoose.model('Asset', assetSchema);