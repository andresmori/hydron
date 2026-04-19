import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface SensorData {
  temperatura: number | null;
  umidade: number | null;
  co_ppm: number | null;
  timestamp: number | null;
}

export default function StatisticsChart() {
  const [history, setHistory] = useState<{temp: number[], co: number[], labels: string[]}>({
    temp: [],
    co: [],
    labels: []
  });

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/dados");
      const result: SensorData = await response.json();
      
      if (result.timestamp) {
        const timeLabel = new Date(result.timestamp * 1000).toLocaleTimeString();
        
        setHistory(prev => {
          const newTemp = [...prev.temp, result.temperatura || 0].slice(-10);
          const newCo = [...prev.co, result.co_ppm || 0].slice(-10);
          const newLabels = [...prev.labels, timeLabel].slice(-10);
          
          return { temp: newTemp, co: newCo, labels: newLabels };
        });
      }
    } catch (error) {
      console.error("Erro ao buscar dados para o gráfico:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  const options: ApexOptions = {
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
    },
    colors: ["#465FFF", "#FF4560"], // Azul para Temp, Vermelho para Carbono (CO)
    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 310,
      type: "area",
      toolbar: {
        show: false,
      },
      animations: {
        enabled: true,
        easing: 'linear',
        dynamicAnimation: {
          speed: 1000
        }
      }
    },
    stroke: {
      curve: "smooth",
      width: [2, 2],
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.45,
        opacityTo: 0,
      },
    },
    grid: {
      xaxis: {
        lines: { show: false },
      },
      yaxis: {
        lines: { show: true },
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      type: "category",
      categories: history.labels,
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "12px",
          colors: ["#6B7280"],
        },
      },
    },
  };

  const series = [
    {
      name: "Temperatura (°C)",
      data: history.temp,
    },
    {
      name: "Monóxido de Carbono (PPM)",
      data: history.co,
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex flex-col gap-5 mb-6 sm:flex-row sm:justify-between">
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Comparativo de Sensores
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Histórico em tempo real: Temperatura vs Carbono (CO)
          </p>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="min-w-[1000px] xl:min-w-full">
          <Chart options={options} series={series} type="area" height={310} />
        </div>
      </div>
    </div>
  );
}
