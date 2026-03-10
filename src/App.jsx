import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import BrandDashboard from './components/BrandDashboard';
import WarehouseDashboard from './components/WarehouseDashboard';
import { Store, Layers, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

function AppContent() {
  const [activeView, setActiveView] = useState('brand'); // 'brand' | 'warehouse'

  return (
    <div className="min-h-screen flex flex-col pt-20 pb-10 relative">
      <div className="absolute top-0 w-full h-64 bg-slate-900 -z-10 rounded-b-[4rem]"></div>

      {/* Top Navigation Toggle */}
      <div className="max-w-md mx-auto mb-8 bg-white/10 p-1 rounded-2xl backdrop-blur-md border border-white/20 flex shadow-xl">
        <button
          onClick={() => setActiveView('brand')}
          className={clsx(
            "flex-1 py-3 px-6 rounded-xl text-sm font-bold flex items-center justify-center transition-all relative",
            activeView === 'brand' ? "text-slate-900" : "text-white/70 hover:text-white"
          )}
        >
          {activeView === 'brand' && (
            <motion.div layoutId="nav-pill" className="absolute inset-0 bg-white rounded-xl shadow-sm -z-10"></motion.div>
          )}
          <Store size={18} className="mr-2" />
          Brand Portal
        </button>
        <button
          onClick={() => setActiveView('warehouse')}
          className={clsx(
            "flex-1 py-3 px-6 rounded-xl text-sm font-bold flex items-center justify-center transition-all relative",
            activeView === 'warehouse' ? "text-slate-900" : "text-white/70 hover:text-white"
          )}
        >
          {activeView === 'warehouse' && (
            <motion.div layoutId="nav-pill" className="absolute inset-0 bg-white rounded-xl shadow-sm -z-10"></motion.div>
          )}
          <Layers size={18} className="mr-2" />
          Admin HQ
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full px-4 md:px-8">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="h-full"
        >
          {activeView === 'brand' ? <BrandDashboard /> : <WarehouseDashboard />}
        </motion.div>
      </main>

    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
