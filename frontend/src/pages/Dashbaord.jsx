import React from 'react'
import { useEffect, useState } from "react";
import API from "../api/axios";

const Dashbaord = () => {

    const [data, setData] = useState({});

    useEffect(() => {
        API.get("dashboard/")
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div>

            <h2>Dashboard</h2>
            <p>Total Assets: {data.total_assets}</p>
            <p>Open Tickets: {data.open_tickets}</p>

        </div>

    );
};

export default Dashbaord;
