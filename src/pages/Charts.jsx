import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

import { Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

function Charts() {
    const lineData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            {
                label: "Employee Growth",
                data: [50, 65, 80, 95, 110, 120],
                borderColor: "#38BDF8",
                backgroundColor: "rgba(56,189,248,0.2)",
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const doughnutData = {
        labels: ["IT", "HR", "Sales", "Finance"],
        datasets: [
            {
                data: [35, 25, 20, 20],
                backgroundColor: [
                    "#4F46E5",
                    "#06B6D4",
                    "#38BDF8",
                    "#8B5CF6",
                ],
                borderWidth: 0,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "white",
                },
            },
        },
        scales: {
            x: {
                ticks: { color: "white" },
                grid: { color: "rgba(255,255,255,0.08)" },
            },
            y: {
                ticks: { color: "white" },
                grid: { color: "rgba(255,255,255,0.08)" },
            },
        },
    };

    return (
        <div className="charts-container">
            <div className="chart-box">
                <h2>Employee Growth</h2>
                <Line data={lineData} options={options} />
            </div>

            <div className="chart-box">
                <h2>Department Distribution</h2>
                <Doughnut data={doughnutData} />
            </div>
        </div>
    );
}

export default Charts;