// Services Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Filter services by category
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter service cards
            serviceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.classList.add('visible');
                        card.classList.remove('hidden');
                    }, 10);
                } else {
                    card.classList.remove('visible');
                    card.classList.add('hidden');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Tab switching functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            const parentCard = button.closest('.service-card');
            
            // Update active tab button within the same service card
            const parentTabButtons = parentCard.querySelectorAll('.tab-btn');
            parentTabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show corresponding tab content
            const parentTabContents = parentCard.querySelectorAll('.tab-content');
            parentTabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Package button click handler
    const packageButtons = document.querySelectorAll('.package-btn');
    packageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceCard = this.closest('.service-card');
            const serviceName = serviceCard.querySelector('h3').textContent;
            const packageType = serviceCard.querySelector('.tab-btn.active').textContent;
            const packagePrice = serviceCard.querySelector('.package-price').textContent;
            
            // Show confirmation message
            const message = `Thank you for your interest in ${serviceName} - ${packageType} package (${packagePrice})! Our team will contact you shortly.`;
            alert(message);
            
            // In a real application, you would submit this to your backend
            console.log('Package selected:', {
                service: serviceName,
                package: packageType,
                price: packagePrice
            });
        });
    });

    // Add hover effects for service cards
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Initialize all services as visible
    serviceCards.forEach(card => {
        card.classList.add('visible');
    });
});

// Additional interactive features
function highlightPopularPackage(serviceCard) {
    const premiumTab = serviceCard.querySelector('[data-tab*="premium"]');
    if (premiumTab) {
        premiumTab.style.backgroundColor = '#fff3cd';
        premiumTab.style.border = '2px solid #ffc107';
    }
}

// Initialize popular package highlighting
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        highlightPopularPackage(card);
    });
});

// Price formatting function (if needed)
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Export functionality for potential use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatPrice,
        highlightPopularPackage
    };
}