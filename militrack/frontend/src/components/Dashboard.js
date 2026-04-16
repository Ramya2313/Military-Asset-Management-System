import React, { useState, useEffect } from 'react';
import API from '../api';

const Dashboard = () => {
    const [assets, setAssets] = useState([]);
    const [selectedAsset, setSelectedAsset] = useState(null);
    const userRole = localStorage.getItem('role');

    useEffect(() => {
        API.get('/purchases/all')
            .then(res => setAssets(res.data))
            .catch(err => console.error("Error fetching assets", err));
    }, []);

    const showMovement = (asset) => {
        const movement = asset.currentBalance - asset.openingBalance;
        setSelectedAsset({ ...asset, movement });
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Military Asset Dashboard</h2>
            {userRole === 'Admin' && <p style={{color: 'blue'}}>Logged in as: Admin (Full Access)</p>}
            
            <table border="1" style={{ width: '100%', textAlign: 'left' }}>
                <thead>
                    <tr>
                        <th>Asset Name</th>
                        <th>Base</th>
                        <th>Current Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {assets.map(asset => (
                        <tr key={asset._id}>
                            <td>{asset.assetName}</td>
                            <td>{asset.base}</td>
                            <td>{asset.currentBalance}</td>
                            <td>
                                <button onClick={() => showMovement(asset)}>View Details</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedAsset && (
                <div style={{ position: 'fixed', top: '20%', left: '30%', background: 'white', border: '2px solid black', padding: '20px', zIndex: 100 }}>
                    <h3>Details for {selectedAsset.assetName}</h3>
                    <p>Opening Balance: {selectedAsset.openingBalance}</p>
                    <p>Net Movement: {selectedAsset.movement}</p>
                    <button onClick={() => setSelectedAsset(null)}>Close</button>
                </div>
            )}
        </div>
    );
};

export default Dashboard;