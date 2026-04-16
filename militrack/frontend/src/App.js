import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Dashboard from './components/Dashboard';
import Purchases from './components/Purchases';
import Transfers from './components/Transfers';
import Assignments from './components/Assignments';

function App() {
    return (
        <Router>
            <div>
                <nav style={{ padding: '10px', background: '#eee' }}>
                    <Link to="/">Dashboard</Link> |{" "}
                    <Link to="/purchases">Purchases</Link> |{" "}
                    <Link to="/transfers">Transfers</Link> |{" "}
                    <Link to="/assignments">Assignments</Link>
                </nav>

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/purchases" element={<Purchases />} />
                    <Route path="/transfers" element={<Transfers />} />
                    <Route path="/assignments" element={<Assignments />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;