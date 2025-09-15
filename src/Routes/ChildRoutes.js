import React from 'react';
import { Route, Routes, } from 'react-router-dom';
import LoginForm from '../Components/LoginForm';
import Home from '../Components/Home';
import MainLayout from '../Layouts/MainLayout';
import Header from '../Layouts/Header';

function ChildRoutes() {
    return (
        <Routes>
            {/* Public Route (Login Page) */}
            <Route path="/" element={<LoginForm />} />
            <Route path="/Header" element={<Header />} />

            {/* Protected Routes wrapped in MainLayout */}
            <Route
                path="/home"
                element={
                    <MainLayout> &nbsp;<br></br>
                        <Home />
                    </MainLayout>
                }
            />

            {/* Add more routes here inside layout if needed */}
        </Routes>
    );
}

export default ChildRoutes;
