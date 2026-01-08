// Path: backend/utils/geo.js

// Function to calculate distance between two coordinates using Haversine formula
const isWithinRadius = (userLat, userLng, collegeLat, collegeLng, radiusMeters) => {
    // R is the Earth's radius in kilometers (approx)
    const R = 6371e3; // meters

    // Convert degrees to radians
    const phi1 = (userLat * Math.PI) / 180;
    const phi2 = (collegeLat * Math.PI) / 180;
    const deltaPhi = ((collegeLat - userLat) * Math.PI) / 180;
    const deltaLambda = ((collegeLng - userLng) * Math.PI) / 180;

    // Haversine formula
    const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
              Math.cos(phi1) * Math.cos(phi2) *
              Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance = R * c; // Distance in meters

    // Check if distance is within the allowed radius
    return distance <= radiusMeters;
};

module.exports = { isWithinRadius };