import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { AVAILABLE_SLOTS } from '../data/mockData';
import { Calendar, Truck, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const SlotBooking = ({ activeBrand, existingRequest }) => {
    const { submitRequest } = useAppContext();

    // Basic default state
    const [qty, setQty] = useState(existingRequest ? existingRequest.requestedQty : activeBrand.metrics.forecast);
    const [slot, setSlot] = useState(existingRequest ? existingRequest.preferredSlot : AVAILABLE_SLOTS[0]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // If DOI is > 4, the brand should ideally not be booking, but we let them try to show the algorithm rejecting them.
    const isHighDoi = activeBrand.metrics.doi > 4;

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate slight network delay for better UX feel during prototype presentation
        setTimeout(() => {
            submitRequest(activeBrand.id, qty, slot);
            setIsSubmitting(false);
        }, 400);
    };

    if (existingRequest && !isSubmitting) {
        return (
            <div className="bg-gray-50 border border-gray-100 border-dashed rounded-xl p-6 text-center">
                <div className="mx-auto w-12 h-12 bg-[#FC8019]/10 rounded-full flex items-center justify-center mb-4">
                    <Truck className="text-[#FC8019]" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Request Pending Algorithm Run</h3>
                <p className="text-gray-500 mt-2 mb-4">
                    You've requested <b>{existingRequest.requestedQty.toLocaleString()} units</b> for the <b>{existingRequest.preferredSlot}</b> slot.
                </p>
                <button
                    onClick={() => submitRequest(activeBrand.id, null, null)} // Hack to "cancel"
                    className="text-sm font-semibold text-gray-500 hover:text-red-500 transition-colors"
                >
                    Cancel Request
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {isHighDoi && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100 flex items-start">
                    <div className="mr-3 mt-0.5">•</div>
                    <div>System Warning: Your DOI is {activeBrand.metrics.doi} days. Stock requests are highly likely to be rejected by the midnight capacity allocator to prevent warehouse bloat.</div>
                </div>
            )}

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Requested Quantity (Units)</label>
                <div className="relative">
                    <input
                        type="number"
                        min="100"
                        max="100000"
                        required
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FC8019] focus:border-transparent font-medium text-lg"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                        <span className="text-sm font-bold text-gray-400">UNITS</span>
                    </div>
                </div>
                <p className="text-xs text-gray-400 mt-2 font-medium">Recommended based on 7D Forecast: {activeBrand.metrics.forecast.toLocaleString()}</p>
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Delivery Slot (Tomorrow)</label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {AVAILABLE_SLOTS.map(s => (
                        <button
                            key={s}
                            type="button"
                            onClick={() => setSlot(s)}
                            className={clsx(
                                "py-3 px-2 rounded-xl border text-sm font-bold transition-all flex flex-col items-center justify-center space-y-1",
                                slot === s
                                    ? "border-[#FC8019] bg-[#FC8019]/5 text-[#FC8019] shadow-[0_0_0_1px_rgba(252,128,25,0.3)]"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                            )}
                        >
                            <Calendar size={18} className={slot === s ? "text-[#FC8019]" : "text-gray-400"} />
                            <span>{s}</span>
                        </button>
                    ))}
                </div>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FC8019] hover:bg-[#E56E10] text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-[#FC8019]/20"
            >
                {isSubmitting ? (
                    <span className="animate-pulse">Submitting to Queue...</span>
                ) : (
                    <>
                        Submit Inwarding Request
                        <ArrowRight size={20} className="ml-2" />
                    </>
                )}
            </button>

        </form>
    );
};

export default SlotBooking;
