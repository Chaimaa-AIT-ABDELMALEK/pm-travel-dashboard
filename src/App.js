import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Accueil from './pages/Accueil';
import Prospection from './pages/Prospection';

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/prospection" element={<Prospection />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;