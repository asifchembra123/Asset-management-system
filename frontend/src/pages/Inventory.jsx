import React from 'react'
import { useEffect, useState } from "react";
import API from "../api/axios";

const Inventory = () => {

    const [items, setItems] = useState([]);

    useEffect(() => {
        API.get("inventory/")
            .then(res => {
                console.log(res.data);
                setItems(res.data.results || res.data);
            });
    }, []);

    return (
        <div>

            <h2>Inventory</h2>
            {items.map((item) => (
                <div key={item.id}>
                    {item.item_type} - Qty: {item.quantity}
                </div>
            ))}

        </div>
    );
};

export default Inventory;
