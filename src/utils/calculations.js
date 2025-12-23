// Calculate row total
export function calculateRowTotal(rate, quantity) {
    const r = parseFloat(rate) || 0;
    const q = parseFloat(quantity) || 0;

    if (r === 0) return 0;
    if (q === 0) return r; // Fixed rate (no quantity)
    return r * q;
}

// Calculate grand total from all items
export function calculateGrandTotal(items) {
    return items.reduce((sum, item) => {
        return sum + calculateRowTotal(item.rate, item.quantity);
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
