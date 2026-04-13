import { useEffect, useState } from 'react';
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function ReChart() {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get("data.json")
        .then(data => setData(data.data));
    },[]);
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ff2200" />
                <XAxis dataKey="name" stroke="#ff2200" />
                <YAxis stroke="#ff2200" />
                <Tooltip cursor={{ stroke: "#ff2200" }} contentStyle={{ backgroundColor: "#ff2200", borderColor: "#ff2200", color: "#fff" }} />
                <Legend />
                <Line type="monotone" dataKey="pv" stroke="#ff2200" dot={{ fill: "#ff2200" }} activeDot={{ r: 8, stroke: "#ff2200" }} />
                <Line type="monotone" dataKey="uv" stroke="#0000ff" dot={{ fill: "#0000ff" }} activeDot={{ stroke: "#0000ff" }} />
            </LineChart>
        </ResponsiveContainer>
    );
}

export default ReChart;