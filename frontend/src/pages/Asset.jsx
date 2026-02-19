import React from 'react'
import { useEffect, useState } from "react";
import API from "../api/axios";

const Asset = () => {

    const [assets, setAssets] = useState([]);
    const [form, setForm] = useState({
        name: "",
        type: "",
        serial_number: "",
        status: "available",
        purchase_date: "",
    });

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        const res = await API.get("assets/");
        setAssets(res.data.results || res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await API.post("assets/", form);
        fetchAssets();
    };

    return (
        <div>

            <h2>Assets</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Type"
                    onChange={(e) => setForm({ ...form, type: e.target.value })} />
                <input placeholder="Serial"
                    onChange={(e) => setForm({ ...form, serial_number: e.target.value })} />
                <input type="date"
                    onChange={(e) => setForm({ ...form, purchase_date: e.target.value })} />
                <button>Add</button>
            </form>

            <hr />

            {assets.map((asset) => (
                <div key={asset.id}>
                    <h4>{asset.name}</h4>
                    <p>Status: {asset.status}</p>
                </div>
            ))}

        </div>
    );
};

export default Asset;
