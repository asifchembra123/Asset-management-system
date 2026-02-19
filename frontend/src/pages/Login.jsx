import React from 'react'
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const [data, setData] = useState({
        username: "",
        password: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const res = await axios.post(
                "http://127.0.0.1:8000/api/login/",
                data
            );

            localStorage.setItem("access", res.data.access);
            localStorage.setItem("refresh", res.data.refresh);

            navigate("/dashboard");
        }
        catch (error) {
            console.log(error.response?.data);
            alert("Invalid username or password");
        }

    };

    return (
        <div>

            <form onSubmit={handleSubmit}>
                <h2>Login</h2>
                <input
                    placeholder="Username"
                    onChange={(e) =>
                        setData({ ...data, username: e.target.value })
                    }
                />
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) =>
                        setData({ ...data, password: e.target.value })
                    }
                />
                <button>Login</button>
            </form>

        </div>
    );
};

export default Login;
