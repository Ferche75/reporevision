import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import './ticketPromedio.css';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TicketPromedio = () => {
  const data = {
    labels: ['Clientes registrados', 'Clientes no registrados'],
    datasets: [
      {
        label: 'Ticket promedio',
        data: [627, 373],
        backgroundColor: ['#C6B4E2', '#F6C3A4'],
        borderRadius: 6,
        barThickness: 50,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `$${ctx.raw}`,
        },
      },
    },
    scales: {
      y: {
        grid: { drawBorder: false, color: '#eee' },
        ticks: { font: { size: 12 } },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 12 } },
      },
    },
  };

  return (
    <div className="card-ticket">
      <h3 className="titulo-ticket">Ticket Promedio General</h3>
      <Bar data={data} options={options} />
    </div>
  );
};

export default TicketPromedio;
