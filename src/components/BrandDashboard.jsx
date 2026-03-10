import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Package, TrendingUp, AlertCircle, Clock, CheckCircle2, ChevronDown } from 'lucide-react';
import SlotBooking from './SlotBooking';

const BrandDashboard = () => {
    const { brands, requests, algorithmResults } = useAppContext();
    const [selectedBrandId, setSelectedBrandId] = useState(brands[0].id);

    const activeBrand = brands.find(b => b.id === selectedBrandId);
    const activeRequest = requests.find(r => r.brandId === selectedBrandId);

    // Find result if algorithm has run
    const resultAssignment = algorithmResults?.assignments?.find(a => a.brandId === selectedBrandId);
    const resultRejection = algorithmResults?.rejections?.find(r => r.brandId === selectedBrandId);

    return (
        <div className="max-w-7xl mx-auto p-6 space-y-6">

            {/* Header & Brand Selector */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 p-2 shadow-sm">
                        <img src={activeBrand.logo} alt={activeBrand.name} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{activeBrand.name}</h1>
                        <p className="text-gray-500 font-medium">{activeBrand.category} Supplier Portal</p>
                    </div>
                </div>

                <div className="relative w-full md:w-64">
                    <select
                        className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FC8019] focus:border-transparent font-medium"
                        value={selectedBrandId}
                        onChange={(e) => setSelectedBrandId(e.target.value)}
                    >
                        {brands.map(brand => (
                            <option key={brand.id} value={brand.id}>{brand.name}</option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <ChevronDown size={18} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Metrics Column */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                        <MetricCard
                            icon={<Package className="text-[#FC8019]" size={24} />}
                            label="Warehouse Stock"
                            value={activeBrand.warehouseStock.toLocaleString()}
                            sub="Units currently stored"
                        />

                        <MetricCard
                            icon={<Clock className={activeBrand.metrics.doi > 4 ? "text-red-500" : "text-blue-500"} size={24} />}
                            label="Days of Inventory (DOI)"
                            value={`${activeBrand.metrics.doi} Days`}
                            sub={activeBrand.metrics.doi > 4 ? "High Risk (Blocked)" : "Healthy Range"}
                            alert={activeBrand.metrics.doi > 4}
                        />

                        <MetricCard
                            icon={<TrendingUp className="text-green-500" size={24} />}
                            label="7-Day Forecast"
                            value={activeBrand.metrics.forecast.toLocaleString()}
                            sub="Expected unit demand"
                        />

                        <MetricCard
                            icon={<AlertCircle className={activeBrand.metrics.reorderBreached ? "text-[#FC8019]" : "text-gray-400"} size={24} />}
                            label="Replenishment Status"
                            value={activeBrand.metrics.reorderBreached ? "Priority Run" : "Normal"}
                            sub={activeBrand.metrics.reorderBreached ? "Stock critically low!" : "Above reorder point"}
                            alert={activeBrand.metrics.reorderBreached}
                        />
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                            <span className="w-2 h-8 bg-[#FC8019] rounded-full mr-3"></span>
                            Request Delivery Slot (Next Day)
                        </h2>

                        {algorithmResults ? (
                            <ResultStatus assignment={resultAssignment} rejection={resultRejection} />
                        ) : (
                            <SlotBooking activeBrand={activeBrand} existingRequest={activeRequest} />
                        )}
                    </div>
                </div>

                {/* Info / Insights Column */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                        {/* Decorative blob */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FC8019] rounded-full opacity-20 blur-2xl"></div>

                        <h3 className="text-lg font-bold mb-4">Instamart Insights</h3>

                        <div className="space-y-4">
                            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                                <p className="text-sm text-gray-300 mb-1">Recommended Action</p>
                                {activeBrand.metrics.doi > 4 ? (
                                    <p className="font-medium text-red-300">Halt inwarding. Run promotional campaigns to reduce your {activeBrand.metrics.doi} Days of Inventory.</p>
                                ) : activeBrand.metrics.reorderBreached ? (
                                    <p className="font-medium text-green-300">Urgent replenishment required to meet forecasted demand of {activeBrand.metrics.forecast} units.</p>
                                ) : (
                                    <p className="font-medium text-white">Stock levels are healthy. Recommend standard replenishment of {Math.floor(activeBrand.metrics.forecast * 0.5)} units to maintain buffer.</p>
                                )}
                            </div>

                            <div className="flex justify-between items-center text-sm border-t border-white/10 pt-4">
                                <span className="text-gray-400">Profit Margin Segment</span>
                                <span className="font-bold text-[#FC8019]">{activeBrand.metrics.margin}% (Tier {(activeBrand.metrics.margin > 20 ? 1 : activeBrand.metrics.margin > 14 ? 2 : 3)})</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

// --- Subcomponents ---

const MetricCard = ({ icon, label, value, sub, alert }) => (
    <div className={`bg-white p-5 rounded-2xl shadow-sm border ${alert ? 'border-red-200 bg-red-50/30' : 'border-gray-100'} flex flex-col`}>
        <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-gray-50">{icon}</div>
        </div>
        <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
        <p className={`text-xs font-medium ${alert ? 'text-red-600' : 'text-gray-400'}`}>{sub}</p>
    </div>
);

const ResultStatus = ({ assignment, rejection }) => {
    if (rejection) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-start space-x-4">
                <AlertCircle className="text-red-500 mt-1" size={28} />
                <div>
                    <h3 className="text-lg font-bold text-red-800">Booking Request Rejected</h3>
                    <p className="text-red-600 mt-1">{rejection.reason}</p>
                    <p className="text-sm text-red-500 mt-3">Please adjust your inventory via promotions or wait for DOI to normalize before requesting new slots.</p>
                </div>
            </div>
        );
    }

    if (assignment) {
        return (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="flex items-start space-x-4">
                    <CheckCircle2 className="text-green-500 mt-1" size={28} />
                    <div>
                        <h3 className="text-lg font-bold text-green-800">Booking Confirmed!</h3>
                        <p className="text-green-700 font-medium mt-1">Your inventory dispatch has been approved by the Instamart allocation engine.</p>
                        <div className="mt-4 flex flex-wrap gap-3">
                            <span className="bg-white text-green-800 px-3 py-1 rounded-lg text-sm font-bold border border-green-200 shadow-sm">
                                Qty: {assignment.finalQty.toLocaleString()} {assignment.finalQty < assignment.originalRequested && `(Partial fill)`}
                            </span>
                            <span className="bg-white text-green-800 px-3 py-1 rounded-lg text-sm font-bold border border-green-200 shadow-sm">
                                Slot: {assignment.assignedSlot}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-100 border-dashed">
            <p className="text-gray-500 font-medium">No request was made for this cycle.</p>
        </div>
    );
};

export default BrandDashboard;
