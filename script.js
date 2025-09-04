// DOM elements
const elements = {
    winRate: document.getElementById('opportunity-win-rate'),
    winRateSlider: document.getElementById('win-rate-slider'),
    costMissedLeads: document.getElementById('cost-missed-leads'),
    costMissedLeadsSlider: document.getElementById('missed-leads-slider'),
    costMistimedOutreach: document.getElementById('cost-mistimed-outreach'),
    costMistimedOutreachSlider: document.getElementById('mistimed-outreach-slider'),
    missedLeadsCost: document.getElementById('missed-leads-cost'),
    mistimedOutreachCost: document.getElementById('mistimed-outreach-cost'),
    totalCost: document.getElementById('total-cost')
};

// Market data simulation (in a real app, this would come from an API)
const marketData = {
    baseAccounts: 50000
};

// Initialize the calculator
function initCalculator() {
    // Set up slider synchronization
    setupSliderSync(elements.winRate, elements.winRateSlider);
    setupSliderSync(elements.dealSize, elements.dealSizeSlider);
    setupSliderSync(elements.costMissedLeads, elements.costMissedLeadsSlider);
    setupSliderSync(elements.costMistimedOutreach, elements.costMistimedOutreachSlider);
    
    // Set up event listeners for all inputs
    setupEventListeners();
    
    // Calculate initial results
    calculateROI();
}

// Set up slider synchronization between number inputs and range sliders
function setupSliderSync(numberInput, slider) {
    numberInput.addEventListener('input', () => {
        slider.value = numberInput.value;
        calculateROI();
    });
    
    slider.addEventListener('input', () => {
        numberInput.value = slider.value;
        calculateROI();
    });
}

// Set up event listeners for all form elements
function setupEventListeners() {
    // No additional form elements to listen to after removing company sizes, territories, and industries
}

// Main calculation function
function calculateROI() {
    // Get input values
    const winRate = parseFloat(elements.winRate.value) / 100;
    const costMissedLeads = parseFloat(elements.costMissedLeads.value);
    const costMistimedOutreach = parseFloat(elements.costMistimedOutreach.value);
    
    // Calculate market size
    const marketSize = calculateMarketSize();
    
    // Calculate cost impacts
    const missedLeadsCost = Math.round(marketSize * costMissedLeads * 0.1); // Assume 10% of accounts are missed leads
    const mistimedOutreachCost = Math.round(marketSize * costMistimedOutreach * 0.05); // Assume 5% have mistimed outreach
    const totalCost = missedLeadsCost + mistimedOutreachCost;
    
    // Update the UI with calculated values
    updateResults({
        missedLeadsCost,
        mistimedOutreachCost,
        totalCost
    });
}

// Calculate market size (simplified without filters)
function calculateMarketSize() {
    return marketData.baseAccounts;
}

// Update the results display
function updateResults(results) {
    // Format numbers with commas
    const formatCurrency = (num) => `$${num.toLocaleString()}`;
    
    // Update each metric with animation
    updateMetric(elements.missedLeadsCost, formatCurrency(results.missedLeadsCost));
    updateMetric(elements.mistimedOutreachCost, formatCurrency(results.mistimedOutreachCost));
    updateMetric(elements.totalCost, formatCurrency(results.totalCost));
}

// Update a single metric with animation
function updateMetric(element, value) {
    if (element.textContent !== value) {
        element.classList.add('updated');
        element.textContent = value;
        
        // Remove animation class after animation completes
        setTimeout(() => {
            element.classList.remove('updated');
        }, 600);
    }
}

// Add some interactive features
function addInteractiveFeatures() {
    // Add tooltips for better UX
    addTooltips();
    
    // Add keyboard navigation
    addKeyboardNavigation();
}

// Add tooltips to form elements
function addTooltips() {
    const tooltipData = {
        'opportunity-win-rate': 'The percentage of opportunities that result in closed deals',
        'average-deal-size': 'The average value of your closed deals',
        'cost-missed-leads': 'Estimated cost per lead that you\'re currently missing due to lack of visibility',
        'cost-mistimed-outreach': 'Cost of reaching out to prospects at the wrong time in their buying cycle'
    };
    
    Object.entries(tooltipData).forEach(([id, text]) => {
        const element = document.getElementById(id);
        if (element) {
            element.title = text;
        }
    });
}

// Add keyboard navigation
function addKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
            e.target.blur();
            calculateROI();
        }
    });
}

// Initialize everything when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initCalculator();
    addInteractiveFeatures();
    
    // Add some sample data for demonstration
    console.log('ROI Calculator initialized successfully!');
    console.log('Try adjusting the sliders to see real-time calculations.');
});

// Export functions for potential external use
window.ROICalculator = {
    calculateROI,
    updateResults,
    getMarketData: () => marketData
};
