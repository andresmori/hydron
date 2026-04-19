import React from "react";

export default function MonthlyTarget() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] h-full flex flex-col items-center justify-center text-center">
      <div className="mb-6">
        <img 
          src="/images/hydron.svg" 
          alt="Hydrion Logo" 
          className="w-32 h-32 object-contain mx-auto"
        />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-2">
        HydrionAirV2
      </h3>
      
      <p className="text-brand-500 font-medium italic mb-6">
        "Respire com confiança, monitore com precisão."
      </p>
      
      <div className="space-y-4">
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
          O HydrionAirV2 é um sistema avançado de monitoramento ambiental projetado para proteger sua saúde e segurança. 
          Utilizando tecnologia de sensores de ponta, monitoramos constantemente os níveis de Monóxido de Carbono (CO), 
          Temperatura e Umidade.
        </p>
        
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium dark:bg-blue-900/20 dark:text-blue-400">
            Segurança
          </span>
          <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium dark:bg-green-900/20 dark:text-green-400">
            Inovação
          </span>
          <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-medium dark:bg-red-900/20 dark:text-red-400">
            Monitoramento
          </span>
        </div>
      </div>
    </div>
  );
}
