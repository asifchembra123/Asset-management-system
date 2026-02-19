import React from 'react'
import { Link } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className='navbar'>
        <div className='logo'>Asset Management</div>
        <ul>
            <li><Link to="/dashboard">Dashboard</Link></li> 
            <li><Link to="/assets">Assets</Link></li>
            <li><Link to="/inventory">Inventory</Link></li>
            <li><Link to="/tickets">Tickets</Link></li>
            </ul>
        </nav>

    );
};

export default Navbar;
