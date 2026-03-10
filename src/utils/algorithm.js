import { WAREHOUSE_CAPACITY, NEW_BRAND_CAPACITY, AVAILABLE_SLOTS } from '../data/mockData';

/**
 * 4-Step Midnight Algorithm for Swiggy Instamart Inwarding
 */
export const runMidnightAlgorithm = (brands, requests, currentStock) => {
    // Deep copy to avoid mutating original state directly during calculation
    const workingRequests = JSON.parse(JSON.stringify(requests));
    const workingBrands = JSON.parse(JSON.stringify(brands));

    let availableCapacity = WAREHOUSE_CAPACITY - currentStock;
    let newBrandCapacity = NEW_BRAND_CAPACITY;
    const assignments = [];
    const rejections = [];

    // Create a fast lookup map for brand data
    const brandMap = new Map();
    workingBrands.forEach(b => brandMap.set(b.id, b));

    // --- STEP 1: PRE-SCREENING ---
    const eligibleRequests = [];

    workingRequests.forEach(req => {
        const brand = brandMap.get(req.brandId);
        const { doi, reorderBreached } = brand.metrics;

        // Exception: Replenishment Priority ignores DOI limits
        if (reorderBreached) {
            eligibleRequests.push({ ...req, brand, approvedQty: req.requestedQty });
            return;
        }

        if (doi > 4) {
            rejections.push({
                brandId: req.brandId,
                brandName: brand.name,
                requestedQty: req.requestedQty,
                reason: "Blocked: DOI > 4 Days (Excess stock)"
            });
        } else if (doi > 2 && doi <= 4) {
            // Capped at 50%
            const cappedQty = Math.floor(req.requestedQty * 0.5);
            eligibleRequests.push({ ...req, brand, approvedQty: cappedQty });
        } else {
            // < 2 days -> Full amount approved for next step
            eligibleRequests.push({ ...req, brand, approvedQty: req.requestedQty });
        }
    });


    // --- STEP 2: PRIORITY SCORING ---
    const scoredRequests = eligibleRequests.map(req => {
        const { velocity, forecast, margin, sellThrough, isNewBrand, reorderBreached } = req.brand.metrics;

        // Score Formula (100 point scale conceptually, though absolute value doesn't matter, just rank)
        // Velocity (30%) + Forecast (20%) + Margin (30%) + SellThrough (20%)
        // Normalize velocity/forecast to a 0-100 scale based on some max for testing. 
        // For this prototype, a simple weighted sum works since values are mock.
        const score = (velocity * 0.3) + (forecast * 0.2) + (margin * 10 * 0.3) + (sellThrough * 10 * 0.2);

        let bucket = "Tier 3";
        if (reorderBreached) bucket = "Replenishment";
        else if (isNewBrand) bucket = "New Brand";
        else if (score > 4000) bucket = "Tier 1";
        else if (score > 2000) bucket = "Tier 2";

        return { ...req, score, bucket };
    });

    // Sort: First by Bucket Priority, then by Margin, then by Score
    const bucketPriority = { "Replenishment": 1, "Tier 1": 2, "Tier 2": 3, "Tier 3": 4, "New Brand": 5 };

    scoredRequests.sort((a, b) => {
        if (bucketPriority[a.bucket] !== bucketPriority[b.bucket]) {
            return bucketPriority[a.bucket] - bucketPriority[b.bucket];
        }
        if (a.brand.metrics.margin !== b.brand.metrics.margin) {
            return b.brand.metrics.margin - a.brand.metrics.margin; // Higher margin wins ties
        }
        return b.score - a.score;
    });


    // --- STEP 3: CAPACITY CHECK ---
    const capacityChecked = [];

    scoredRequests.forEach(req => {
        let allocatedQty = 0;

        if (req.bucket === "New Brand") {
            if (newBrandCapacity > 0) {
                allocatedQty = Math.min(req.approvedQty, newBrandCapacity);
                newBrandCapacity -= allocatedQty;
                // Don't deduct from global available capacity to keep logic separate as per PRD pool, 
                // OR we can say the 5k is part of the 100k. Let's assume it's part of the 100k.
                availableCapacity -= allocatedQty;
            }
        } else {
            if (availableCapacity > 0) {
                allocatedQty = Math.min(req.approvedQty, availableCapacity);
                availableCapacity -= allocatedQty;
            }
        }

        if (allocatedQty > 0) {
            capacityChecked.push({ ...req, finalQty: allocatedQty, originalRequested: req.requestedQty });
        } else {
            rejections.push({
                brandId: req.brandId,
                brandName: req.brand.name,
                requestedQty: req.requestedQty,
                reason: "Warehouse Capacity Full"
            });
        }
    });


    // --- STEP 4: SLOT ASSIGNMENT ---
    // Highest score gets first pick. One brand per slot for this prototype's simple logic (or fit as many)
    // PRD: "One brand per slot" / "Highest scoring brand gets first pick"
    const slotStatus = {
        "08:00 AM": null,
        "11:00 AM": null,
        "02:00 PM": null,
        "05:00 PM": null
    };

    // Capacity Checked is already sorted by highest priority/score
    capacityChecked.forEach(req => {
        // Try preferred slot first
        if (slotStatus[req.preferredSlot] === null) {
            slotStatus[req.preferredSlot] = req.brandId;
            assignments.push({ ...req, assignedSlot: req.preferredSlot });
        } else {
            // Find next available slot
            const available = AVAILABLE_SLOTS.find(slot => slotStatus[slot] === null);
            if (available) {
                slotStatus[available] = req.brandId;
                assignments.push({ ...req, assignedSlot: available });
            } else {
                // Rolled over to next day
                rejections.push({
                    brandId: req.brandId,
                    brandName: req.brand.name,
                    requestedQty: req.requestedQty,
                    reason: "No delivery slots left today. Rolled over to tomorrow."
                });
            }
        }
    });

    return {
        assignments,
        rejections,
        spaceRemaining: availableCapacity,
        simulatedAt: new Date().toISOString()
    };
};
