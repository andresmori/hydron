import { Outlet } from "react-router";

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Simple Header */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
        <div className="max-w-(--breakpoint-2xl) mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <img 
                src="/images/hydron.svg" 
                alt="Hydrion Logo" 
                className="h-10 w-auto"
              />
              <span className="text-xl font-bold text-gray-800 dark:text-white/90">
                HydrionAirV2
              </span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 font-medium hidden sm:block">
              Sistema de Monitoramento Ambiental
            </div>
          </div>
        </div>
      </header>

      <main className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
