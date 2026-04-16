import React, { useState } from 'react';
import API from '../api';

function Transfers() {
    const [data, setData] = useState({ assetName: '', fromBase: '', toBase: '', quantity: 0 });

    const handleTransfer = async (e) => {
        e.preventDefault();
        try {
            await API.post('/transfers', data);
            alert("Transfer Completed");
        } catch (err) {
            alert(err.response.data.message);
        }
    };

    return (
        <form onSubmit={handleTransfer} className="p-4">
            <h3>Asset Transfer</h3>
            <input placeholder="Asset Name" onChange={e => setData({...data, assetName: e.target.value})} />
            <input placeholder="From Base" onChange={e => setData({...data, fromBase: e.target.value})} />
            <input placeholder="To Base" onChange={e => setData({...data, toBase: e.target.value})} />
            <input type="number" onChange={e => setData({...data, quantity: e.target.value})} />
            <button type="submit">Transfer Asset</button>
        </form>
    );
}

export default Transfers;