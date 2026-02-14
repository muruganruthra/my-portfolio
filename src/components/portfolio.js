import React from "react";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Portfolio() {
    const navigate = useNavigate();

    const handleLogout = () => {
        signOut(auth);
        navigate("/login");
    };

    return (
        <div>
            <h1>Welcome to your Portfolio</h1>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Portfolio;