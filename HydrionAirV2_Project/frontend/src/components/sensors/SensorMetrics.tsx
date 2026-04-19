import React, { useEffect, useState } from "react";
import {
  BoltIcon,
  AlertIcon,
} from "../../icons";
import Badge from "../ui/badge/Badge";

interface SensorData {
  temperatura: number | null;
  umidade: number | null;
  co_ppm: number | null;
  timestamp: number | null;
}

export default function SensorMetrics() {
  const [data, setData] = useState<SensorData>({
    temperatura: null,
    umidade: null,
    co_ppm: null,
    timestamp: null,
  });

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/dados");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Erro ao buscar dados do sensor:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  // Cálculo para o círculo de temperatura (Max 50°C para o círculo)
  const tempLimit = 50;
  const tempValue = data.temperatura || 0;
  const percentage = Math.min((tempValue / tempLimit) * 100, 100);
  const strokeDasharray = 2 * Math.PI * 45; // Circunferência do círculo (r=45)
  const strokeDashoffset = strokeDasharray - (percentage / 100) * strokeDasharray;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
      
      {/* <!-- Temperatura Item Start (Circular) --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 flex flex-col items-center justify-center">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
          Temperatura
        </span>
        <div className="relative flex items-center justify-center">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              className="text-gray-200 dark:text-gray-700"
              strokeWidth="8"
              stroke="currentColor"
              fill="transparent"
              r="45"
              cx="64"
              cy="64"
            />
            <circle
              className="text-brand-500 transition-all duration-500"
              strokeWidth="8"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="45"
              cx="64"
              cy="64"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-2xl font-bold text-gray-800 dark:text-white/90">
              {data.temperatura !== null ? `${data.temperatura.toFixed(1)}°C` : "--"}
            </span>
          </div>
        </div>
        {data.temperatura && data.temperatura > 30 && (
          <Badge color="error" className="mt-4">Quente</Badge>
        )}
      </div>

      {/* <!-- Umidade Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoltIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Umidade
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {data.umidade !== null ? `${data.umidade.toFixed(1)}%` : "--"}
            </h4>
          </div>
          {data.umidade && data.umidade < 30 && (
            <Badge color="warning">Seco</Badge>
          )}
        </div>
      </div>

      {/* <!-- CO PPM Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <AlertIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              CO (PPM)
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {data.co_ppm !== null ? `${data.co_ppm.toFixed(2)}` : "--"}
            </h4>
          </div>
          {data.co_ppm && data.co_ppm > 100 && (
            <Badge color="error">Perigo</Badge>
          )}
        </div>
      </div>

    </div>
  );
}
