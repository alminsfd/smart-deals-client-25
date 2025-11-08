// Main Layout
import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Bnanner from '../components/Bnanner';

const MainLayout = () => {
    return (
        <div>
           <Navbar></Navbar> 
           <Bnanner></Bnanner>
           <Outlet></Outlet>
        </div>
    );
};

export default MainLayout;