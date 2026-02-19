import React from 'react'
import { useEffect, useState } from "react";
import API from "../api/axios";

const Tickets = () => {

    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        API.get("tickets/")
            .then(res => {
                console.log(res.data);
                setTickets(res.data.results || res.data);
            });
    }, []);

    return (
        <div>

            <h2>Tickets</h2>
            {tickets.map((t) => (
                <div key={t.id}>
                    <p>{t.issue}</p>
                    <p>Status: {t.status}</p>
                </div>
            ))}

        </div>
    );
};

export default Tickets;
