import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Layers, Zap, Info, Play, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const WarehouseDashboard = () => {
    const {
        requests,
        algorithmResults,
        currentTotalStock,
        maxCapacity,
        triggerAlgorithm,
        resetDemo
    } = useAppContext();

    const [simulating, setSimulating] = useState(false);

    const capacityPerc = Math.round((currentTotalStock / maxCapacity) * 100);
    const requestedTotal = requests.reduce((sum, req) => sum + req.requestedQty, 0);

    const handleSimulate = () => {
        setSimulating(true);
        // Fake 2 second delay to show "algorithm running" animation
        setTimeout(() => {
            triggerAlgorithm();
            setSimulating(false);
        }, 2000);
    };

    return (
        <div className="max-w-7xl mx-auto p-6 space-y-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-900 text-white p-6 rounded-2xl shadow-lg border border-gray-800">
                <div>
                    <h1 className="text-2xl font-bold flex items-center">
                        <Layers className="text-[#FC8019] mr-3" size={28} />
                        Warehouse Command Center
                    </h1>
                    <p className="text-gray-400 font-medium ml-10 mt-1">Allocation Engine & Status Monitoring</p>
                </div>
                {algorithmResults && (
                    <button
                        onClick={resetDemo}
                        className="mt-4 md:mt-0 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-bold rounded-xl transition-colors"
                    >
                        Reset Simulation
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Capacity & Action */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10"></div>

                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Current Capacity</h2>

                        <div className="relative pt-2">
                            <div className="flex mb-2 items-center justify-between">
                                <div>
                                    <span className="text-3xl font-black text-gray-900">{currentTotalStock.toLocaleString()}</span>
                                    <span className="text-sm text-gray-500 font-medium ml-1">/ 100K Units</span>
                                </div>
                                <span className="text-xl font-bold text-gray-900">{capacityPerc}%</span>
                            </div>

                            <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-gray-100 mt-4">
                                <div
                                    style={{ width: `${capacityPerc}%` }}
                                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"
                                ></div>
                            </div>
                            <p className="text-sm text-gray-500 font-medium flex items-center mt-4">
                                <Info size={16} className="mr-2 text-blue-400" />
                                {(maxCapacity - currentTotalStock).toLocaleString()} units available space
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Pending Requests</h2>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <p className="text-3xl font-black text-gray-900">{requests.length}</p>
                                <p className="text-sm text-gray-500 font-medium">Brands in Queue</p>
                            </div>
                            <div className="text-right">
                                <p className="text-3xl font-black text-[#FC8019]">{requestedTotal.toLocaleString()}</p>
                                <p className="text-sm text-gray-500 font-medium">Total Units Requested</p>
                            </div>
                        </div>

                        {!algorithmResults && (
                            <button
                                onClick={handleSimulate}
                                disabled={simulating || requests.length === 0}
                                className={clsx(
                                    "w-full py-4 rounded-xl font-bold flex justify-center items-center transition-all",
                                    simulating
                                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                        : requests.length === 0
                                            ? "bg-gray-50 text-gray-400 cursor-not-allowed"
                                            : "bg-gray-900 text-white hover:bg-gray-800 shadow-xl shadow-gray-900/20"
                                )}
                            >
                                {simulating ? (
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        className="mr-2"
                                    >
                                        <Zap className="text-[#FC8019]" size={20} />
                                    </motion.div>
                                ) : (
                                    <Play className="mr-2 text-[#FC8019]" size={20} fill="#FC8019" />
                                )}
                                {simulating ? 'Running Optimization Engine...' : 'Run Midnight Algorithm'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Column: Dynamic Data View */}
                <div className="lg:col-span-2">

                    <AnimatePresence mode="wait">
                        {!algorithmResults ? (
                            <motion.div
                                key="before"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full"
                            >
                                <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                    <span className="w-2 h-6 bg-gray-200 rounded-full mr-3"></span>
                                    Incoming Delivery Queue
                                </h2>

                                {requests.length === 0 ? (
                                    <div className="h-64 flex flex-col items-center justify-center text-gray-400">
                                        <Layers size={48} className="mb-4 opacity-50" />
                                        <p className="font-medium">No brand requests pending.</p>
                                        <p className="text-sm mt-1">Switch to Brand Interface to submit requests.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {requests.map(req => {
                                            const brand = useAppContext().brands.find(b => b.id === req.brandId);
                                            return (
                                                <div key={req.brandId} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                                                    <div className="flex items-center space-x-4">
                                                        <img src={brand.logo} alt={brand.name} className="w-10 h-10 object-contain rounded" />
                                                        <div>
                                                            <h3 className="font-bold text-gray-900">{brand.name}</h3>
                                                            <p className="text-xs text-gray-500 font-medium">Requested: {req.requestedQty.toLocaleString()} units</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold">
                                                            {req.preferredSlot}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="after"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl shadow-xl shadow-[#FC8019]/5 border border-[#FC8019]/20 overflow-hidden h-full flex flex-col"
                            >
                                <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 text-white flex justify-between items-center">
                                    <div>
                                        <h2 className="text-lg font-bold flex items-center">
                                            <Zap className="text-[#FC8019] mr-2" size={20} fill="#FC8019" />
                                            Algorithm Results
                                        </h2>
                                        <p className="text-xs text-gray-400 mt-1 font-medium">Allocated based on PRD logic constraints.</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-green-400">
                                            {(maxCapacity - algorithmResults.spaceRemaining).toLocaleString()}
                                        </p>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total Final Approvals</p>
                                    </div>
                                </div>

                                <div className="p-6 flex-1 overflow-y-auto space-y-8">

                                    {/* Approvals Section */}
                                    <div>
                                        <h3 className="text-sm font-bold tracking-wider text-green-700 uppercase mb-4 flex items-center">
                                            <CheckCircle2 className="mr-2" size={16} /> Approvals & Slot Assignments
                                        </h3>
                                        {algorithmResults.assignments.length === 0 ? (
                                            <p className="text-sm text-gray-500 font-medium italic">No requests approved.</p>
                                        ) : (
                                            <div className="space-y-3">
                                                {algorithmResults.assignments.map(a => (
                                                    <div key={a.brandId} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-green-50/50 border border-green-100 rounded-xl relative overflow-hidden">
                                                        {a.bucket === "Replenishment" && <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>}
                                                        {a.bucket === "New Brand" && <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>}

                                                        <div className="flex items-center space-x-3 mb-3 sm:mb-0">
                                                            <img src={a.brand.logo} alt={a.brand.name} className="w-8 h-8 object-contain rounded" />
                                                            <div>
                                                                <div className="flex items-center space-x-2">
                                                                    <h4 className="font-bold text-gray-900">{a.brand.name}</h4>
                                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                                                                        {a.bucket}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center justify-between sm:justify-end space-x-4">
                                                            <div className="text-right">
                                                                <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Approved</p>
                                                                <p className="font-black text-green-700 text-lg">
                                                                    {a.finalQty.toLocaleString()}
                                                                </p>
                                                                {a.finalQty !== a.originalRequested && (
                                                                    <p className="text-[10px] text-orange-600 font-bold">Partial</p>
                                                                )}
                                                            </div>
                                                            <ArrowRight className="text-gray-300" size={16} />
                                                            <div className="text-left bg-white px-3 py-2 rounded-lg border border-gray-200 shadow-sm min-w-[100px]">
                                                                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Slot</p>
                                                                <p className="font-bold text-gray-900">{a.assignedSlot}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Rejections Section */}
                                    {algorithmResults.rejections.length > 0 && (
                                        <div>
                                            <h3 className="text-sm font-bold tracking-wider text-red-700 uppercase mb-4 flex items-center">
                                                <XCircle className="mr-2" size={16} /> Blocked / Rejected
                                            </h3>
                                            <div className="space-y-3">
                                                {algorithmResults.rejections.map((r, i) => (
                                                    <div key={i} className="flex justify-between items-start p-4 bg-red-50 border border-red-100 rounded-xl">
                                                        <div>
                                                            <h4 className="font-bold text-gray-900">{r.brandName}</h4>
                                                            <p className="text-sm font-medium text-red-700 mt-1">{r.reason}</p>
                                                        </div>
                                                        <span className="text-xs font-bold text-gray-400 line-through">
                                                            {r.requestedQty.toLocaleString()} req
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </div>

        </div>
    );
};

export default WarehouseDashboard;
