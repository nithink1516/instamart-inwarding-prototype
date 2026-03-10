import React, { createContext, useContext, useState } from 'react';
import { mockBrands, WAREHOUSE_CAPACITY } from '../data/mockData';
import { runMidnightAlgorithm } from '../utils/algorithm';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Global State
    const [brands, setBrands] = useState(mockBrands);
    const [requests, setRequests] = useState([]); // [{ brandId, requestedQty, preferredSlot }]
    const [algorithmResults, setAlgorithmResults] = useState(null);

    // Calculate dynamic warehouse stock across all brands
    const currentTotalStock = brands.reduce((sum, brand) => sum + brand.warehouseStock, 0);

    // Brand Action: Submit a delivery request
    const submitRequest = (brandId, requestedQty, preferredSlot) => {
        setRequests(prev => {
            // Replace existing request if they submit again
            const filtered = prev.filter(r => r.brandId !== brandId);
            return [...filtered, { brandId, requestedQty: Number(requestedQty), preferredSlot, timestamp: new Date() }];
        });
    };

    // Warehouse Action: Run the Midnight Algorithm
    const triggerAlgorithm = () => {
        const results = runMidnightAlgorithm(brands, requests, currentTotalStock);
        setAlgorithmResults(results);

        // In a real app, this would also update 'brands' stock levels after delivery
        // For the prototype, we just hold the results to display them
    };

    // Reset the prototype state
    const resetDemo = () => {
        setRequests([]);
        setAlgorithmResults(null);
    };

    return (
        <AppContext.Provider value={{
            brands,
            requests,
            algorithmResults,
            currentTotalStock,
            maxCapacity: WAREHOUSE_CAPACITY,
            submitRequest,
            triggerAlgorithm,
            resetDemo
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
