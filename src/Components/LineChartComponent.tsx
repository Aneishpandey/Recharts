import { CartesianGrid, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis,LineChart  } from "recharts";

import { lineChartData } from "@/data/lineChartData";


export const LineChartComponent = () => {
    const lines = [
        {dataKey: 'users', color: '#8884d8', name:'Users'},
        {dataKey: 'revenue', color: '#82ca9d', name:'Revenue'}
    ];
    return (
        <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">User Growth</h2>
            <div className="h-80">
                <ResponsiveContainer width = "100%" height= "100%">
                    <LineChart data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />    
                        <XAxis dataKey= "name"/>
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        {lines.map((line) => (
                            <Line key ={line.dataKey}
                            type={"monotone"}
                            dataKey={line.dataKey}
                            stroke="line.color"
                            activeDot={{ r:8}}
                            name="line.name" />
                        ))}  
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}


