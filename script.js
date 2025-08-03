// Global variable to store travel data
let travelData = null;

// Fetch travel data from external JSON file
async function loadTravelData() {
    try {
        const response = await fetch('./travel1.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        travelData = await response.json();
        console.log('Travel data loaded successfully:', travelData);
    } catch (error) {
        console.error('Error loading travel data:', error);
        // Fallback data in case the JSON file can't be loaded
        travelData = {
            "countries": [
                {
                    "id": 1,
                    "name": "Australia",
                    "cities": [
                        {
                            "name": "Sydney, Australia",
                            "imageUrl": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                            "description": "A vibrant city known for its iconic landmarks like the Sydney Opera House and Sydney Harbour Bridge."
                        },
                        {
                            "name": "Melbourne, Australia",
                            "imageUrl": "https://images.unsplash.com/photo-1545044846-351ba102b6d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
                            "description": "A cultural hub famous for its art, food, and diverse neighborhoods."
                        }
                    ]
                },
                {
                    "id": 2,
                    "name": "Japan",
                    "cities": [
                        {
                            "name": "Tokyo, Japan",
                            "imageUrl": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2094&q=80",
                            "description": "A bustling metropolis blending tradition and modernity, famous for its cherry blossoms and rich culture."
                        },
                        {
                            "name": "Kyoto, Japan",
                            "imageUrl": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                            "description": "Known for its historic temples, gardens, and traditional tea houses."
                        }
                    ]
                }
            ],
            "temples": [],
            "beaches": []
        };
        alert('Could not load travel data from JSON file. Using fallback data.');
    }
}

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const searchResults = document.getElementById('searchResults');

// Search functionality
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        alert('Please enter a search term');
        return;
    }

    if (!travelData) {
        alert('Travel data is still loading. Please try again in a moment.');
        return;
    }

    const results = [];

    // Search through countries and cities
    if (travelData.countries) {
        travelData.countries.forEach(country => {
            if (country.cities) {
                country.cities.forEach(city => {
                    if (city.name.toLowerCase().includes(query) ||
                        city.description.toLowerCase().includes(query) ||
                        country.name.toLowerCase().includes(query)) {
                        results.push(city);
                    }
                });
            }
        });
    }

    // Search through temples
    if (travelData.temples) {
        travelData.temples.forEach(temple => {
            if (temple.name.toLowerCase().includes(query) ||
                temple.description.toLowerCase().includes(query)) {
                results.push(temple);
            }
        });
    }

    // Search through beaches
    if (travelData.beaches) {
        travelData.beaches.forEach(beach => {
            if (beach.name.toLowerCase().includes(query) ||
                beach.description.toLowerCase().includes(query)) {
                results.push(beach);
            }
        });
    }

    displayResults(results, query);
}

function displayResults(results, query) {
    searchResults.innerHTML = '';

    if (results.length === 0) {
        searchResults.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <h3>No results found for "${query}"</h3>
                <p>Try searching for countries, cities, temples, or beaches.</p>
            </div>
        `;
    } else {
        const resultsHTML = results.map(item => `
            <div class="search-result-item">
                <img src="${item.imageUrl}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/400x200?text=Image+Not+Available'">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <button class="visit-btn" onclick="visitDestination('${item.name}')">Visit</button>
            </div>
        `).join('');

        searchResults.innerHTML = resultsHTML;
    }

    searchResults.style.display = 'block';
}

function clearSearch() {
    searchInput.value = '';
    searchResults.innerHTML = '';
    searchResults.style.display = 'none';
}

function visitDestination(destinationName) {
    alert(`Redirecting to ${destinationName}... (This would typically redirect to a booking page)`);
}

// Smooth scrolling for navigation links
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Event listeners
searchBtn.addEventListener('click', performSearch);
clearBtn.addEventListener('click', clearSearch);

// Allow search on Enter key press
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Navigation links smooth scrolling
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        smoothScroll(target);
    });
});

// Contact form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        alert(`Thank you ${name}! Your message has been sent successfully. We'll get back to you soon.`);
        // Reset form
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    } else {
        alert('Please fill in all fields.');
    }
});

// Book Now button functionality
document.querySelector('.book-btn').addEventListener('click', function() {
    alert('Redirecting to booking page... (This would typically redirect to a booking system)');
});

// Hide search results when clicking outside
document.addEventListener('click', function(e) {
    if (!searchResults.contains(e.target) &&
        !searchInput.contains(e.target) &&
        !searchBtn.contains(e.target)) {
        if (searchResults.style.display === 'block' && searchInput.value === '') {
            searchResults.style.display = 'none';
        }
    }
});

// Add some sample search suggestions
const searchSuggestions = ['Australia', 'Japan', 'Brazil', 'temple', 'beach', 'Sydney', 'Tokyo', 'Rio'];

// Add placeholder cycling effect
let placeholderIndex = 0;
setInterval(() => {
    if (!document.activeElement || document.activeElement !== searchInput) {
        searchInput.placeholder = `Try "${searchSuggestions[placeholderIndex]}"`;
        placeholderIndex = (placeholderIndex + 1) % searchSuggestions.length;
    }
}, 3000);

// Add loading animation for search
function showLoading() {
    searchResults.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: #2d8f6f;"></i>
            <p style="margin-top: 1rem; color: #666;">Searching destinations...</p>
        </div>
    `;
    searchResults.style.display = 'block';
}

// Update performSearch function to include loading and use external JSON
const originalPerformSearch = performSearch;
performSearch = function() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        alert('Please enter a search term');
        return;
    }

    if (!travelData) {
        alert('Travel data is still loading. Please try again in a moment.');
        return;
    }

    showLoading();

    // Simulate API delay
    setTimeout(() => {
        const results = [];

        // Search through countries and cities
        if (travelData.countries) {
            travelData.countries.forEach(country => {
                if (country.cities) {
                    country.cities.forEach(city => {
                        if (city.name.toLowerCase().includes(query) ||
                            city.description.toLowerCase().includes(query) ||
                            country.name.toLowerCase().includes(query)) {
                            results.push(city);
                        }
                    });
                }
            });
        }

        // Search through temples
        if (travelData.temples) {
            travelData.temples.forEach(temple => {
                if (temple.name.toLowerCase().includes(query) ||
                    temple.description.toLowerCase().includes(query)) {
                    results.push(temple);
                }
            });
        }

        // Search through beaches
        if (travelData.beaches) {
            travelData.beaches.forEach(beach => {
                if (beach.name.toLowerCase().includes(query) ||
                    beach.description.toLowerCase().includes(query)) {
                    results.push(beach);
                }
            });
        }

        displayResults(results, query);
    }, 800);
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load travel data when the page loads
    loadTravelData();

    // Show loading message initially
    console.log('TravelBloom application initialized');
});