import React, { useState } from "react";
import { sendMetaEvent } from "../../../utils/metaEvent";

const MetaEventForm = () => {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Call the function to send event
        await sendMetaEvent("Lead", email, phone);
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 border rounded shadow">
            <h2 className="text-lg font-bold mb-2">Submit Your Details</h2>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                className="border p-2 mb-2 w-full"
                required
            />
            <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter Phone"
                className="border p-2 mb-2 w-full"
                required
            />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Submit</button>
        </form>
    );
};

export default MetaEventForm;
