// Calculate row total
// Returns null if quantity is not provided (so amount shows blank)
export function calculateRowTotal(rate, quantity) {
    const r = parseFloat(rate) || 0;
    const q = parseFloat(quantity);

    if (r === 0) return 0;
    if (isNaN(q) || quantity === '' || quantity === null || quantity === undefined) {
        return null; // No quantity - amount should be blank
    }
    if (q === 0) return 0;
    return r * q;
}

// Calculate grand total from all items
// Only includes items that have a valid amount (quantity provided)
export function calculateGrandTotal(items) {
    return items.reduce((sum, item) => {
        const total = calculateRowTotal(item.rate, item.quantity);
        // Only add if total is a valid number (not null)
        return sum + (total !== null ? total : 0);
    }, 0);
}

// Calculate GST amount
export function calculateGST(total, percentage = 18) {
    return (total * percentage) / 100;
}

// Format currency in INR
export function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

// Format number with Indian comma system
export function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num);
}
