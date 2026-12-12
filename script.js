// Local Storage Manager
class LocalStorageManager {
    static setItem(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    }

    static getItem(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    }

    static removeItem(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    }

    static clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }
}

// Data Manager for CRUD operations
class DataManager {
    constructor() {
        this.workers = this.loadWorkers();
        this.users = this.loadUsers();
        this.jobs = this.loadJobs();
        this.reviews = this.loadReviews();
        this.messages = this.loadMessages();
    }

    // Workers CRUD
    loadWorkers() {
        const defaultWorkers = [
            {
                id: 1,
                name: "Raj Kumar",
                skills: ["Plumbing", "Pipe Fitting"],
                location: "Village A",
                rating: 4.8,
                experience: "5 years",
                phone: "+91 XXXXXXXX",
                priceRange: { min: 500, max: 1500 },
                description: "Expert plumber with 5 years of experience",
                availability: "Available",
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                name: "Priya Sharma",
                skills: ["Tailoring", "Embroidery"],
                location: "Village B", 
                rating: 4.9,
                experience: "8 years",
                phone: "+91 XXXXXXXX",
                priceRange: { min: 300, max: 800 },
                description: "Professional tailor specializing in traditional wear",
                availability: "Available",
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                name: "Amit Patel",
                skills: ["Carpentry", "Furniture Making"],
                location: "Village C",
                rating: 4.7,
                experience: "6 years",
                phone: "+91 XXXXXXXX",
                priceRange: { min: 800, max: 2500 },
                description: "Skilled carpenter creating custom furniture",
                availability: "Available",
                createdAt: new Date().toISOString()
            },
            {
                id: 4,
                name: "Sunita Devi",
                skills: ["Cooking", "Catering"],
                location: "Village A",
                rating: 4.9,
                experience: "10 years",
                phone: "+91 XXXXXXXX",
                priceRange: { min: 400, max: 1200 },
                description: "Professional cook for events and daily meals",
                availability: "Available",
                createdAt: new Date().toISOString()
            },
            {
                id: 5,
                name: "Mohan Singh",
                skills: ["Electrician", "Wiring"],
                location: "Village D",
                rating: 4.6,
                experience: "7 years",
                phone: "+91 XXXXXXXX",
                priceRange: { min: 600, max: 1800 },
                description: "Licensed electrician for all electrical work",
                availability: "Available",
                createdAt: new Date().toISOString()
            },
            {
                id: 6,
                name: "Laxmi Nair",
                skills: ["Beautician", "Hair Styling"],
                location: "Village B",
                rating: 4.8,
                experience: "4 years",
                phone: "+91 XXXXXXXX",
                priceRange: { min: 200, max: 600 },
                description: "Professional beautician and hair stylist",
                availability: "Available",
                createdAt: new Date().toISOString()
            }
        ];
        return LocalStorageManager.getItem('skillmitra_workers', defaultWorkers);
    }

    saveWorkers() {
        return LocalStorageManager.setItem('skillmitra_workers', this.workers);
    }

    addWorker(worker) {
        const newWorker = {
            ...worker,
            id: this.generateId(),
            rating: 0,
            availability: worker.availability || 'Available',
            createdAt: new Date().toISOString()
        };
        this.workers.push(newWorker);
        this.saveWorkers();
        return newWorker;
    }

    updateWorker(id, updates) {
        const index = this.workers.findIndex(w => w.id === id);
        if (index !== -1) {
            this.workers[index] = { ...this.workers[index], ...updates };
            this.saveWorkers();
            return this.workers[index];
        }
        return null;
    }

    deleteWorker(id) {
        const index = this.workers.findIndex(w => w.id === id);
        if (index !== -1) {
            const deleted = this.workers.splice(index, 1)[0];
            this.saveWorkers();
            return deleted;
        }
        return null;
    }

    // Users CRUD
    loadUsers() {
        return LocalStorageManager.getItem('skillmitra_users', []);
    }

    saveUsers() {
        return LocalStorageManager.setItem('skillmitra_users', this.users);
    }

    addUser(user) {
        const newUser = {
            ...user,
            id: this.generateId(),
            createdAt: new Date().toISOString(),
            isActive: true
        };
        this.users.push(newUser);
        this.saveUsers();
        return newUser;
    }

    updateUser(id, updates) {
        const index = this.users.findIndex(u => u.id === id);
        if (index !== -1) {
            this.users[index] = { ...this.users[index], ...updates };
            this.saveUsers();
            return this.users[index];
        }
        return null;
    }

    // Jobs CRUD
    loadJobs() {
        return LocalStorageManager.getItem('skillmitra_jobs', []);
    }

    saveJobs() {
        return LocalStorageManager.setItem('skillmitra_jobs', this.jobs);
    }

    addJob(job) {
        const newJob = {
            ...job,
            id: this.generateId(),
            status: 'open',
            createdAt: new Date().toISOString()
        };
        this.jobs.push(newJob);
        this.saveJobs();
        return newJob;
    }

    // Reviews CRUD
    loadReviews() {
        return LocalStorageManager.getItem('skillmitra_reviews', []);
    }

    saveReviews() {
        return LocalStorageManager.setItem('skillmitra_reviews', this.reviews);
    }

    addReview(review) {
        const newReview = {
            ...review,
            id: this.generateId(),
            createdAt: new Date().toISOString()
        };
        this.reviews.push(newReview);
        this.saveReviews();
        
        // Update worker rating
        this.updateWorkerRating(review.workerId, review.rating);
        return newReview;
    }

    updateWorkerRating(workerId, newRating) {
        const workerReviews = this.reviews.filter(r => r.workerId === workerId);
        if (workerReviews.length > 0) {
            const avgRating = workerReviews.reduce((sum, r) => sum + r.rating, 0) / workerReviews.length;
            this.updateWorker(workerId, { rating: Math.round(avgRating * 10) / 10 });
        }
    }

    // Messages CRUD
    loadMessages() {
        return LocalStorageManager.getItem('skillmitra_messages', []);
    }

    saveMessages() {
        return LocalStorageManager.setItem('skillmitra_messages', this.messages);
    }

    addMessage(message) {
        const newMessage = {
            ...message,
            id: this.generateId(),
            timestamp: new Date().toISOString(),
            read: false
        };
        this.messages.push(newMessage);
        this.saveMessages();
        return newMessage;
    }

    getMessagesBetweenUsers(user1Id, user2Id) {
        return this.messages.filter(m => 
            (m.senderId === user1Id && m.receiverId === user2Id) ||
            (m.senderId === user2Id && m.receiverId === user1Id)
        ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }

    // Utility methods
    generateId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }

    // Advanced filtering
    filterWorkers(filters) {
        return this.workers.filter(worker => {
            if (filters.location && !worker.location.toLowerCase().includes(filters.location.toLowerCase())) {
                return false;
            }
            if (filters.minRating && worker.rating < filters.minRating) {
                return false;
            }
            if (filters.skills && filters.skills.length > 0) {
                const hasSkill = filters.skills.some(skill => 
                    worker.skills.some(workerSkill => 
                        workerSkill.toLowerCase().includes(skill.toLowerCase())
                    )
                );
                if (!hasSkill) return false;
            }
            if (filters.minPrice && worker.priceRange.min < filters.minPrice) {
                return false;
            }
            if (filters.maxPrice && worker.priceRange.max > filters.maxPrice) {
                return false;
            }
            if (filters.experience && filters.experience.length > 0) {
                const workerExp = parseInt(worker.experience);
                const hasExperience = filters.experience.some(exp => {
                    switch(exp) {
                        case 'beginner': return workerExp <= 2;
                        case 'intermediate': return workerExp > 2 && workerExp <= 5;
                        case 'expert': return workerExp > 5;
                        default: return true;
                    }
                });
                if (!hasExperience) return false;
            }
            return true;
        });
    }
}

// Initialize data manager
const dataManager = new DataManager();

// Dark Mode Manager
class DarkModeManager {
    constructor() {
        this.isDarkMode = LocalStorageManager.getItem('skillmitra_dark_mode', false);
        this.init();
    }

    init() {
        this.applyTheme();
        this.createToggleButton();
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
        document.body.classList.toggle('dark-mode', this.isDarkMode);
    }

    createToggleButton() {
        const toggleButton = document.createElement('button');
        toggleButton.className = 'dark-mode-toggle';
        toggleButton.innerHTML = `
            <i class="fas fa-${this.isDarkMode ? 'sun' : 'moon'}"></i>
            <span>${this.isDarkMode ? 'Light' : 'Dark'} Mode</span>
        `;
        toggleButton.addEventListener('click', () => this.toggle());
        
        // Add to header or create header if doesn't exist
        let header = document.querySelector('header');
        if (!header) {
            header = document.createElement('header');
            header.className = 'app-header';
            document.body.insertBefore(header, document.body.firstChild);
        }
        header.appendChild(toggleButton);
    }

    toggle() {
        this.isDarkMode = !this.isDarkMode;
        LocalStorageManager.setItem('skillmitra_dark_mode', this.isDarkMode);
        this.applyTheme();
        
        // Update toggle button
        const toggleButton = document.querySelector('.dark-mode-toggle');
        if (toggleButton) {
            toggleButton.innerHTML = `
                <i class="fas fa-${this.isDarkMode ? 'sun' : 'moon'}"></i>
                <span>${this.isDarkMode ? 'Light' : 'Dark'} Mode</span>
            `;
        }
        
        // Show notification
        notificationManager.show('Theme changed to ' + (this.isDarkMode ? 'dark' : 'light') + ' mode', 'success');
    }
}

// Notification Manager
class NotificationManager {
    constructor() {
        this.notifications = [];
        this.container = this.createContainer();
    }

    createContainer() {
        const container = document.createElement('div');
        container.className = 'notification-container';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(container);
        return container;
    }

    show(message, type = 'info', duration = 4000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = this.getIcon(type);
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${icon}"></i>
                <span>${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            background: ${this.getBackgroundColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
            transform: translateX(100%);
            transition: all 0.3s ease;
            max-width: 350px;
            word-wrap: break-word;
        `;

        this.container.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove
        setTimeout(() => {
            this.remove(notification);
        }, duration);

        return notification;
    }

    remove(notification) {
        if (notification && notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }

    getIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getBackgroundColor(type) {
        const colors = {
            success: 'linear-gradient(135deg, #4CAF50, #45a049)',
            error: 'linear-gradient(135deg, #f44336, #d32f2f)',
            warning: 'linear-gradient(135deg, #ff9800, #f57c00)',
            info: 'linear-gradient(135deg, #2196F3, #1976D2)'
        };
        return colors[type] || colors.info;
    }
}

// Initialize managers
const darkModeManager = new DarkModeManager();
const notificationManager = new NotificationManager();

// DOM Elements
const workersGrid = document.getElementById('workersGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');
const registerModal = document.getElementById('registerModal');
const closeModal = document.querySelector('.close');
const joinButtons = document.querySelectorAll('.btn-primary, .btn-hero-secondary');

// Advanced Filter Manager
class FilterManager {
    constructor() {
        this.filters = {
            location: '',
            minRating: 0,
            skills: [],
            minPrice: 0,
            maxPrice: 10000,
            experience: []
        };
        this.createFilterPanel();
    }

    createFilterPanel() {
        const filterPanel = document.createElement('div');
        filterPanel.className = 'filter-panel';
        filterPanel.innerHTML = `
            <div class="filter-header">
                <h3><i class="fas fa-filter"></i> Advanced Filters</h3>
                <button class="clear-filters-btn" onclick="filterManager.clearFilters()">
                    <i class="fas fa-times"></i> Clear All
                </button>
            </div>
            
            <div class="filter-group">
                <label>Location</label>
                <input type="text" id="locationFilter" placeholder="Enter location..." 
                       onchange="filterManager.updateFilter('location', this.value)">
            </div>
            
            <div class="filter-group">
                <label>Minimum Rating</label>
                <select id="ratingFilter" onchange="filterManager.updateFilter('minRating', parseFloat(this.value))">
                    <option value="0">Any Rating</option>
                    <option value="3">3+ Stars</option>
                    <option value="4">4+ Stars</option>
                    <option value="4.5">4.5+ Stars</option>
                </select>
            </div>
            
            <div class="filter-group">
                <label>Skills</label>
                <div class="skill-checkboxes">
                    <label><input type="checkbox" value="Plumbing" onchange="filterManager.toggleSkill('Plumbing')"> Plumbing</label>
                    <label><input type="checkbox" value="Tailoring" onchange="filterManager.toggleSkill('Tailoring')"> Tailoring</label>
                    <label><input type="checkbox" value="Carpentry" onchange="filterManager.toggleSkill('Carpentry')"> Carpentry</label>
                    <label><input type="checkbox" value="Cooking" onchange="filterManager.toggleSkill('Cooking')"> Cooking</label>
                    <label><input type="checkbox" value="Electrician" onchange="filterManager.toggleSkill('Electrician')"> Electrician</label>
                    <label><input type="checkbox" value="Beautician" onchange="filterManager.toggleSkill('Beautician')"> Beautician</label>
                </div>
            </div>
            
            <div class="filter-group">
                <label>Price Range (₹)</label>
                <div class="price-range">
                    <input type="range" id="minPriceFilter" min="0" max="5000" value="0" 
                           oninput="filterManager.updatePriceRange()">
                    <input type="range" id="maxPriceFilter" min="0" max="5000" value="5000" 
                           oninput="filterManager.updatePriceRange()">
                    <div class="price-display">
                        <span id="minPriceDisplay">₹0</span> - <span id="maxPriceDisplay">₹5000</span>
                    </div>
                </div>
            </div>
            
            <div class="filter-group">
                <label>Experience Level</label>
                <div class="experience-checkboxes">
                    <label><input type="checkbox" value="beginner" onchange="filterManager.toggleExperience('beginner')"> Beginner (0-2 years)</label>
                    <label><input type="checkbox" value="intermediate" onchange="filterManager.toggleExperience('intermediate')"> Intermediate (3-5 years)</label>
                    <label><input type="checkbox" value="expert" onchange="filterManager.toggleExperience('expert')"> Expert (5+ years)</label>
                </div>
            </div>
            
            <div class="filter-actions">
                <button class="apply-filters-btn" onclick="filterManager.applyFilters()">
                    <i class="fas fa-search"></i> Apply Filters
                </button>
            </div>
        `;

        // Insert filter panel inside the workers section, before the cards grid
        const workersSection = document.getElementById('workers');
        const workersContainer = workersSection?.querySelector('.container');
        const workersGridElement = document.getElementById('workersGrid');
        if (workersContainer && workersGridElement) {
            workersContainer.insertBefore(filterPanel, workersGridElement);
        }
    }

    updateFilter(key, value) {
        this.filters[key] = value;
        this.applyFilters();
    }

    toggleSkill(skill) {
        const index = this.filters.skills.indexOf(skill);
        if (index > -1) {
            this.filters.skills.splice(index, 1);
        } else {
            this.filters.skills.push(skill);
        }
        this.applyFilters();
    }

    toggleExperience(experience) {
        const index = this.filters.experience.indexOf(experience);
        if (index > -1) {
            this.filters.experience.splice(index, 1);
        } else {
            this.filters.experience.push(experience);
        }
        this.applyFilters();
    }

    updatePriceRange() {
        const minPrice = document.getElementById('minPriceFilter').value;
        const maxPrice = document.getElementById('maxPriceFilter').value;
        
        this.filters.minPrice = parseInt(minPrice);
        this.filters.maxPrice = parseInt(maxPrice);
        
        document.getElementById('minPriceDisplay').textContent = `₹${minPrice}`;
        document.getElementById('maxPriceDisplay').textContent = `₹${maxPrice}`;
        
        this.applyFilters();
    }

    applyFilters() {
        const filteredWorkers = dataManager.filterWorkers(this.filters);
        displayWorkers(filteredWorkers);
        
        // Show filter count
        const filterCount = Object.values(this.filters).filter(v => 
            v !== '' && v !== 0 && (Array.isArray(v) ? v.length > 0 : true)
        ).length;
        
        if (filterCount > 0) {
            notificationManager.show(`${filteredWorkers.length} workers found with current filters`, 'info', 2000);
        }
    }

    clearFilters() {
        this.filters = {
            location: '',
            minRating: 0,
            skills: [],
            minPrice: 0,
            maxPrice: 10000,
            experience: []
        };
        
        // Reset UI elements
        document.getElementById('locationFilter').value = '';
        document.getElementById('ratingFilter').value = '0';
        document.querySelectorAll('.skill-checkboxes input').forEach(cb => cb.checked = false);
        document.querySelectorAll('.experience-checkboxes input').forEach(cb => cb.checked = false);
        document.getElementById('minPriceFilter').value = 0;
        document.getElementById('maxPriceFilter').value = 5000;
        this.updatePriceRange();
        
        displayWorkers(dataManager.workers);
        notificationManager.show('All filters cleared', 'info', 2000);
    }
}

// Display workers with enhanced cards
function displayWorkers(workersToShow) {
    if (!workersGrid) return;
    
    workersGrid.innerHTML = '';
    
    if (workersToShow.length === 0) {
        workersGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No workers found</h3>
                <p>Try adjusting your search criteria or filters</p>
                <button onclick="filterManager.clearFilters()" class="clear-search-btn">
                    Clear Filters
                </button>
            </div>
        `;
        return;
    }
    
    workersToShow.forEach(worker => {
        const workerCard = document.createElement('div');
        workerCard.className = 'worker-card';
        
        workerCard.innerHTML = `
            <div class="worker-header">
                <div class="worker-avatar">${worker.name.split(' ').map(n => n[0]).join('')}</div>
                <div class="worker-info">
                    <h3>${worker.name}</h3>
                    <div class="worker-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${worker.location}
                    </div>
                    <div class="worker-price">
                        <i class="fas fa-rupee-sign"></i>
                        ₹${worker.priceRange.min} - ₹${worker.priceRange.max}
                    </div>
                </div>
            </div>
            
            <div class="worker-description">
                <p>${worker.description}</p>
            </div>
            
            <div class="worker-skills">
                ${worker.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
            
            <div class="worker-rating">
                <div class="stars">
                    ${'★'.repeat(Math.floor(worker.rating))}${worker.rating % 1 !== 0 ? '½' : ''}
                </div>
                <span>${worker.rating} • ${worker.experience}</span>
                <span class="availability ${worker.availability.toLowerCase()}">${worker.availability}</span>
            </div>
            
            <div class="worker-actions">
                <button class="contact-btn" onclick="contactWorker('${worker.name}', '${worker.phone}')">
                    <i class="fas fa-phone"></i> Contact
                </button>
                <button class="review-btn" onclick="openReviewModal(${worker.id})">
                    <i class="fas fa-star"></i> Review
                </button>
                <button class="chat-btn" onclick="openChat(${worker.id})">
                    <i class="fas fa-comments"></i> Chat
                </button>
            </div>
        `;
        
        workersGrid.appendChild(workerCard);
    });
}

// Search functionality
function searchWorkers() {
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';

    if (searchTerm === '') {
        displayWorkers(dataManager.workers);
        return;
    }

    const filteredWorkers = dataManager.workers.filter(worker =>
        worker.skills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
        worker.name.toLowerCase().includes(searchTerm) ||
        worker.location.toLowerCase().includes(searchTerm)
    );

    displayWorkers(filteredWorkers);
}

// Rating & Review System
class ReviewSystem {
    constructor() {
        this.currentWorkerId = null;
    }

    openReviewModal(workerId) {
        this.currentWorkerId = workerId;
        const worker = dataManager.workers.find(w => w.id === workerId);
        if (!worker) return;

        const modal = document.createElement('div');
        modal.className = 'review-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Rate & Review ${worker.name}</h3>
                    <button class="close-modal" onclick="this.closest('.review-modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <div class="rating-section">
                        <label>Rating</label>
                        <div class="star-rating" id="starRating">
                            <i class="fas fa-star" data-rating="1"></i>
                            <i class="fas fa-star" data-rating="2"></i>
                            <i class="fas fa-star" data-rating="3"></i>
                            <i class="fas fa-star" data-rating="4"></i>
                            <i class="fas fa-star" data-rating="5"></i>
                        </div>
                        <span class="rating-text">Click to rate</span>
                    </div>
                    
                    <div class="review-section">
                        <label for="reviewText">Your Review</label>
                        <textarea id="reviewText" placeholder="Share your experience with this worker..." rows="4"></textarea>
                    </div>
                    
                    <div class="review-actions">
                        <button class="submit-review-btn" onclick="reviewSystem.submitReview()">
                            <i class="fas fa-paper-plane"></i> Submit Review
                        </button>
                        <button class="cancel-review-btn" onclick="this.closest('.review-modal').remove()">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        this.setupStarRating();
    }

    setupStarRating() {
        const stars = document.querySelectorAll('#starRating .fas.fa-star');
        let currentRating = 0;

        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                currentRating = index + 1;
                this.updateStarDisplay(currentRating);
            });

            star.addEventListener('mouseenter', () => {
                this.updateStarDisplay(index + 1);
            });
        });

        document.getElementById('starRating').addEventListener('mouseleave', () => {
            this.updateStarDisplay(currentRating);
        });
    }

    updateStarDisplay(rating) {
        const stars = document.querySelectorAll('#starRating .fas.fa-star');
        const ratingText = document.querySelector('.rating-text');
        
        stars.forEach((star, index) => {
            if (index < rating) {
                star.style.color = '#ffc107';
            } else {
                star.style.color = '#ddd';
            }
        });

        const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
        ratingText.textContent = rating > 0 ? texts[rating] : 'Click to rate';
    }

    submitReview() {
        const rating = document.querySelectorAll('#starRating .fas.fa-star[style*="rgb(255, 193, 7)"]').length;
        const reviewText = document.getElementById('reviewText').value.trim();

        if (rating === 0) {
            notificationManager.show('Please select a rating', 'warning');
            return;
        }

        if (!reviewText) {
            notificationManager.show('Please write a review', 'warning');
            return;
        }

        const review = {
            workerId: this.currentWorkerId,
            rating: rating,
            comment: reviewText,
            reviewerName: 'Anonymous User' // In real app, get from auth
        };

        dataManager.addReview(review);
        notificationManager.show('Thank you for your review!', 'success');
        
        // Close modal
        document.querySelector('.review-modal').remove();
        
        // Refresh worker display
        displayWorkers(dataManager.workers);
    }
}

// Chat System
class ChatSystem {
    constructor() {
        this.currentChatId = null;
        this.isOpen = false;
    }

    openChat(workerId) {
        const worker = dataManager.workers.find(w => w.id === workerId);
        if (!worker) return;

        this.currentChatId = workerId;
        this.isOpen = true;

        const chatModal = document.createElement('div');
        chatModal.className = 'chat-modal';
        chatModal.innerHTML = `
            <div class="chat-container">
                <div class="chat-header">
                    <div class="chat-user-info">
                        <div class="chat-avatar">${worker.name.split(' ').map(n => n[0]).join('')}</div>
                        <div>
                            <h4>${worker.name}</h4>
                            <span class="chat-status">Online</span>
                        </div>
                    </div>
                    <button class="close-chat" onclick="chatSystem.closeChat()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="chat-messages" id="chatMessages">
                    ${this.renderMessages(workerId)}
                </div>
                
                <div class="chat-input">
                    <input type="text" id="chatInput" placeholder="Type your message..." 
                           onkeypress="if(event.key==='Enter') chatSystem.sendMessage()">
                    <button onclick="chatSystem.sendMessage()">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(chatModal);
        this.scrollToBottom();
    }

    renderMessages(workerId) {
        const messages = dataManager.getMessagesBetweenUsers('current_user', workerId);
        
        if (messages.length === 0) {
            return `
                <div class="no-messages">
                    <i class="fas fa-comments"></i>
                    <p>Start a conversation with ${dataManager.workers.find(w => w.id === workerId)?.name}</p>
                </div>
            `;
        }

        return messages.map(message => `
            <div class="message ${message.senderId === 'current_user' ? 'sent' : 'received'}">
                <div class="message-content">
                    <p>${message.content}</p>
                    <span class="message-time">${this.formatTime(message.timestamp)}</span>
                </div>
            </div>
        `).join('');
    }

    sendMessage() {
        const input = document.getElementById('chatInput');
        const content = input.value.trim();
        
        if (!content) return;

        const message = {
            senderId: 'current_user',
            receiverId: this.currentChatId,
            content: content
        };

        dataManager.addMessage(message);
        
        // Add message to UI
        const messagesContainer = document.getElementById('chatMessages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message sent';
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${content}</p>
                <span class="message-time">${this.formatTime(new Date().toISOString())}</span>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        input.value = '';
        this.scrollToBottom();

        // Simulate worker response
        setTimeout(() => {
            this.simulateWorkerResponse();
        }, 1000 + Math.random() * 2000);
    }

    simulateWorkerResponse() {
        const responses = [
            "Thank you for your message! I'll get back to you soon.",
            "I'm available for your project. When would you like to start?",
            "That sounds great! I have experience with that type of work.",
            "I can help you with that. What's your budget range?",
            "I'm interested in your project. Let's discuss the details."
        ];

        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const message = {
            senderId: this.currentChatId,
            receiverId: 'current_user',
            content: randomResponse
        };

        dataManager.addMessage(message);
        
        // Add response to UI
        const messagesContainer = document.getElementById('chatMessages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message received';
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${randomResponse}</p>
                <span class="message-time">${this.formatTime(new Date().toISOString())}</span>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        this.scrollToBottom();
    }

    closeChat() {
        const chatModal = document.querySelector('.chat-modal');
        if (chatModal) {
            chatModal.remove();
        }
        this.isOpen = false;
        this.currentChatId = null;
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatMessages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

// Contact worker with enhanced functionality
function contactWorker(name, phone) {
    const contactModal = document.createElement('div');
    contactModal.className = 'contact-modal';
    contactModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Contact ${name}</h3>
                <button class="close-modal" onclick="this.closest('.contact-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="modal-body">
                <div class="contact-options">
                    <button class="contact-option" onclick="window.open('tel:${phone}')">
                        <i class="fas fa-phone"></i>
                        <span>Call Now</span>
                    </button>
                    
                    <button class="contact-option" onclick="navigator.clipboard.writeText('${phone}').then(() => notificationManager.show('Phone number copied!', 'success'))">
                        <i class="fas fa-copy"></i>
                        <span>Copy Number</span>
                    </button>
                    
                    <button class="contact-option" onclick="this.closest('.contact-modal').remove(); chatSystem.openChat(${dataManager.workers.find(w => w.name === name)?.id})">
                        <i class="fas fa-comments"></i>
                        <span>Start Chat</span>
                    </button>
                </div>
                
                <div class="contact-info">
                    <p><strong>Phone:</strong> ${phone}</p>
                    <p><strong>Available:</strong> 9 AM - 6 PM</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(contactModal);
}

// Modal functionality
function openModal() {
    if (registerModal) registerModal.style.display = 'block';
}

function closeModalFunc() {
    if (registerModal) registerModal.style.display = 'none';
}

// Public-page event listeners
if (searchBtn) searchBtn.addEventListener('click', searchWorkers);
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchWorkers();
    });
}

if (closeModal) closeModal.addEventListener('click', closeModalFunc);
joinButtons.forEach(btn => btn.addEventListener('click', openModal));

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (registerModal && e.target === registerModal) {
        closeModalFunc();
    }
});

// Show skills field only for workers
const initialUserTypeSelect = document.getElementById('registerType');
if (initialUserTypeSelect) {
    initialUserTypeSelect.addEventListener('change', function() {
        const skillsGroup = document.getElementById('skillsGroup');
        if (skillsGroup) {
            skillsGroup.style.display = this.value === 'worker' ? 'block' : 'none';
        }
    });
}
// Initialize systems
const filterManager = new FilterManager();
const reviewSystem = new ReviewSystem();
const chatSystem = new ChatSystem();

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Display initial workers
    displayWorkers(dataManager.workers);
    
    // Setup search functionality
    if (searchBtn) {
        searchBtn.addEventListener('click', searchWorkers);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchWorkers();
        });
        
        // Real-time search
        searchInput.addEventListener('input', function() {
            clearTimeout(this.searchTimeout);
            this.searchTimeout = setTimeout(searchWorkers, 300);
        });
    }
    
    // Setup modal functionality
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    if (joinButtons) {
        joinButtons.forEach(btn => btn.addEventListener('click', openModal));
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === registerModal) {
            closeModalFunc();
        }
    });
    
    // Show skills field only for workers
    const userTypeSelect = document.querySelector('select');
    if (userTypeSelect) {
        userTypeSelect.addEventListener('change', function() {
            const skillsGroup = document.getElementById('skillsGroup');
            if (skillsGroup) {
                skillsGroup.style.display = this.value === 'worker' ? 'block' : 'none';
            }
        });
    }
    
    // Add smooth scrolling for page navigation links
    document.querySelectorAll('a.nav-link[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Registration submission
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(e.target);
            const userData = {
                name: formData.get('name').trim(),
                email: formData.get('email').trim(),
                phone: formData.get('phone').trim(),
                location: formData.get('location').trim(),
                userType: formData.get('userType'),
                skills: formData.get('skills')
                    ? formData.get('skills').split(',').map(skill => skill.trim()).filter(Boolean)
                    : []
            };

            if (userData.userType === 'worker') {
                dataManager.addWorker({
                    name: userData.name,
                    location: userData.location,
                    skills: userData.skills.length ? userData.skills : ['General Services'],
                    experience: 'Not specified',
                    phone: userData.phone,
                    description: 'New community worker available for local work.',
                    priceRange: { min: 0, max: 0 },
                    availability: 'Available'
                });
                displayWorkers(dataManager.workers);
            }

            dataManager.addUser(userData);
            notificationManager.show('Thank you for joining SkillMitra!', 'success');
            closeModalFunc();
            e.target.reset();
        });
    }

    const jobForm = document.getElementById('jobForm');
    if (jobForm) {
        jobForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            dataManager.addJob({
                title: formData.get('title').trim(),
                description: formData.get('description').trim(),
                location: formData.get('location').trim(),
                budget: parseInt(formData.get('budget'), 10),
                clientName: formData.get('clientName').trim(),
                workerName: 'Unassigned'
            });
            notificationManager.show('Your job has been posted!', 'success');
            e.target.reset();
        });
    }

    document.querySelectorAll('[data-open-register]').forEach(button => {
        button.addEventListener('click', openModal);
    });

    document.querySelectorAll('[data-scroll-to]').forEach(button => {
        button.addEventListener('click', () => {
            const section = document.getElementById(button.dataset.scrollTo);
            if (section) section.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const currentYear = document.getElementById('currentYear');
    if (currentYear) currentYear.textContent = new Date().getFullYear();
    
    // Add interactive effects to worker cards
    document.addEventListener('click', (e) => {
        if (e.target.closest('.worker-card')) {
            const card = e.target.closest('.worker-card');
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    });
    
    // Show welcome notification
    setTimeout(() => {
        notificationManager.show('Welcome to SkillMitra! Explore our skilled workers.', 'info', 3000);
    }, 1000);

    const params = new URLSearchParams(window.location.search);
    if (params.get('action') === 'search') {
        document.getElementById('workers')?.scrollIntoView({ behavior: 'smooth' });
    }
});

// Global functions for HTML onclick handlers
function openReviewModal(workerId) {
    reviewSystem.openReviewModal(workerId);
}

function openChat(workerId) {
    chatSystem.openChat(workerId);
}

// PWA Manager
class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.init();
    }

    init() {
        this.registerServiceWorker();
        this.setupInstallPrompt();
        this.setupOfflineHandling();
    }

    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('Service Worker registered successfully:', registration);
                
                // Handle updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.showUpdateNotification();
                        }
                    });
                });
            } catch (error) {
                console.error('Service Worker registration failed:', error);
            }
        }
    }

    setupInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            this.showInstallButton();
        });

        window.addEventListener('appinstalled', () => {
            console.log('PWA was installed');
            this.hideInstallButton();
            notificationManager.show('SkillMitra has been installed successfully!', 'success');
        });
    }

    showInstallButton() {
        const installButton = document.createElement('button');
        installButton.className = 'install-pwa-btn';
        installButton.innerHTML = `
            <i class="fas fa-download"></i>
            Install App
        `;
        installButton.onclick = () => this.installPWA();
        
        // Add to header or create install banner
        const header = document.querySelector('.app-header') || document.querySelector('.navbar');
        if (header) {
            header.appendChild(installButton);
        }
    }

    hideInstallButton() {
        const installButton = document.querySelector('.install-pwa-btn');
        if (installButton) {
            installButton.remove();
        }
    }

    async installPWA() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            const { outcome } = await this.deferredPrompt.userChoice;
            console.log(`User response to the install prompt: ${outcome}`);
            this.deferredPrompt = null;
        }
    }

    showUpdateNotification() {
        const updateNotification = document.createElement('div');
        updateNotification.className = 'update-notification';
        updateNotification.innerHTML = `
            <div class="update-content">
                <i class="fas fa-sync-alt"></i>
                <span>New version available!</span>
                <button onclick="pwaManager.updateApp()" class="update-btn">Update</button>
                <button onclick="this.parentElement.parentElement.remove()" class="close-btn">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(updateNotification);
    }

    updateApp() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistration().then(registration => {
                if (registration && registration.waiting) {
                    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
                    window.location.reload();
                }
            });
        }
    }

    setupOfflineHandling() {
        window.addEventListener('online', () => {
            notificationManager.show('You are back online!', 'success');
            this.syncOfflineData();
        });

        window.addEventListener('offline', () => {
            notificationManager.show('You are offline. Some features may be limited.', 'warning');
        });
    }

    async syncOfflineData() {
        // Sync any offline actions when back online
        const offlineActions = JSON.parse(localStorage.getItem('offlineActions') || '[]');
        if (offlineActions.length > 0) {
            notificationManager.show('Syncing offline data...', 'info');
            // Implement sync logic here
            localStorage.removeItem('offlineActions');
        }
    }
}

// Advanced Search with Fuzzy Search
class AdvancedSearchManager {
    constructor() {
        this.searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
        this.suggestions = [];
        this.init();
    }

    init() {
        this.createSearchInterface();
        this.setupEventListeners();
    }

    createSearchInterface() {
        const searchContainer = document.querySelector('.search-box');
        if (!searchContainer) return;

        // Add autocomplete container
        const autocompleteContainer = document.createElement('div');
        autocompleteContainer.className = 'autocomplete-container';
        autocompleteContainer.innerHTML = `
            <div class="search-suggestions" id="searchSuggestions"></div>
            <div class="search-history" id="searchHistory"></div>
        `;
        
        searchContainer.appendChild(autocompleteContainer);
    }

    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;

        searchInput.addEventListener('input', (e) => {
            this.handleSearchInput(e.target.value);
        });

        searchInput.addEventListener('focus', () => {
            this.showSearchHistory();
        });

        searchInput.addEventListener('blur', () => {
            setTimeout(() => this.hideSuggestions(), 200);
        });
    }

    handleSearchInput(query) {
        if (query.length < 2) {
            this.hideSuggestions();
            return;
        }

        this.generateSuggestions(query);
        this.showSuggestions();
    }

    generateSuggestions(query) {
        const allSkills = [...new Set(dataManager.workers.flatMap(w => w.skills))];
        const allLocations = [...new Set(dataManager.workers.map(w => w.location))];
        const allNames = dataManager.workers.map(w => w.name);

        const suggestions = [
            ...this.fuzzySearch(query, allSkills, 'skill'),
            ...this.fuzzySearch(query, allLocations, 'location'),
            ...this.fuzzySearch(query, allNames, 'worker')
        ];

        this.suggestions = suggestions.slice(0, 8);
    }

    fuzzySearch(query, items, type) {
        const results = [];
        const lowerQuery = query.toLowerCase();

        items.forEach(item => {
            const lowerItem = item.toLowerCase();
            let score = 0;

            // Exact match
            if (lowerItem === lowerQuery) {
                score = 100;
            }
            // Starts with query
            else if (lowerItem.startsWith(lowerQuery)) {
                score = 80;
            }
            // Contains query
            else if (lowerItem.includes(lowerQuery)) {
                score = 60;
            }
            // Fuzzy match
            else if (this.calculateFuzzyScore(lowerQuery, lowerItem) > 0.6) {
                score = 40;
            }

            if (score > 0) {
                results.push({
                    text: item,
                    type: type,
                    score: score
                });
            }
        });

        return results.sort((a, b) => b.score - a.score);
    }

    calculateFuzzyScore(query, text) {
        let score = 0;
        let queryIndex = 0;

        for (let i = 0; i < text.length && queryIndex < query.length; i++) {
            if (text[i] === query[queryIndex]) {
                score++;
                queryIndex++;
            }
        }

        return queryIndex === query.length ? score / query.length : 0;
    }

    showSuggestions() {
        const suggestionsContainer = document.getElementById('searchSuggestions');
        if (!suggestionsContainer) return;

        if (this.suggestions.length === 0) {
            suggestionsContainer.innerHTML = '';
            return;
        }

        suggestionsContainer.innerHTML = this.suggestions.map(suggestion => `
            <div class="suggestion-item" data-type="${suggestion.type}" data-text="${suggestion.text}">
                <i class="fas fa-${this.getSuggestionIcon(suggestion.type)}"></i>
                <span>${suggestion.text}</span>
                <span class="suggestion-type">${suggestion.type}</span>
            </div>
        `).join('');

        // Add click handlers
        suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                const text = item.dataset.text;
                document.getElementById('searchInput').value = text;
                this.addToHistory(text);
                this.hideSuggestions();
                searchWorkers();
            });
        });

        suggestionsContainer.style.display = 'block';
    }

    showSearchHistory() {
        const historyContainer = document.getElementById('searchHistory');
        if (!historyContainer) return;

        if (this.searchHistory.length === 0) {
            historyContainer.innerHTML = '';
            return;
        }

        historyContainer.innerHTML = `
            <div class="history-header">
                <span>Recent Searches</span>
                <button onclick="advancedSearchManager.clearHistory()" class="clear-history-btn">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            ${this.searchHistory.slice(0, 5).map(item => `
                <div class="history-item" onclick="advancedSearchManager.selectHistoryItem('${item}')">
                    <i class="fas fa-history"></i>
                    <span>${item}</span>
                </div>
            `).join('')}
        `;

        historyContainer.style.display = 'block';
    }

    hideSuggestions() {
        const suggestionsContainer = document.getElementById('searchSuggestions');
        const historyContainer = document.getElementById('searchHistory');
        
        if (suggestionsContainer) suggestionsContainer.style.display = 'none';
        if (historyContainer) historyContainer.style.display = 'none';
    }

    addToHistory(query) {
        if (!query.trim()) return;
        
        this.searchHistory = this.searchHistory.filter(item => item !== query);
        this.searchHistory.unshift(query);
        this.searchHistory = this.searchHistory.slice(0, 10);
        
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
    }

    selectHistoryItem(item) {
        document.getElementById('searchInput').value = item;
        this.hideSuggestions();
        searchWorkers();
    }

    clearHistory() {
        this.searchHistory = [];
        localStorage.removeItem('searchHistory');
        this.hideSuggestions();
    }

    getSuggestionIcon(type) {
        const icons = {
            skill: 'wrench',
            location: 'map-marker-alt',
            worker: 'user'
        };
        return icons[type] || 'search';
    }
}

// Initialize PWA and Advanced Search
const pwaManager = new PWAManager();
const advancedSearchManager = new AdvancedSearchManager();

// Export for external use
window.SkillMitra = {
    dataManager,
    filterManager,
    reviewSystem,
    chatSystem,
    notificationManager,
    darkModeManager,
    pwaManager,
    advancedSearchManager,
    displayWorkers,
    searchWorkers,
    contactWorker
};