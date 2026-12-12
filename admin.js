// Admin Dashboard JavaScript

class AdminManager {
    constructor() {
        this.currentSection = 'dashboard';
        this.charts = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDashboardData();
        this.initializeCharts();
        this.loadAllData();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.showSection(section);
            });
        });

        // Sidebar toggle
        const sidebarToggle = document.querySelector('.sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                document.querySelector('.admin-sidebar').classList.toggle('open');
            });
        }

        // Search functionality
        const adminSearch = document.getElementById('adminSearch');
        if (adminSearch) {
            adminSearch.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Form submissions
        const addUserForm = document.getElementById('addUserForm');
        if (addUserForm) {
            addUserForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddUser(e.target);
            });
        }

        const addWorkerForm = document.getElementById('addWorkerForm');
        if (addWorkerForm) {
            addWorkerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddWorker(e.target);
            });
        }

        // Settings form
        const settingsForm = document.querySelector('.settings-form');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSaveSettings(e.target);
            });
        }

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.admin-section').forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        // Show selected section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Add active class to nav item
        const navItem = document.querySelector(`[data-section="${sectionName}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }

        this.currentSection = sectionName;

        // Load section-specific data
        this.loadSectionData(sectionName);
    }

    loadSectionData(sectionName) {
        switch (sectionName) {
            case 'dashboard':
                this.loadDashboardData();
                break;
            case 'users':
                this.loadUsersData();
                break;
            case 'workers':
                this.loadWorkersData();
                break;
            case 'jobs':
                this.loadJobsData();
                break;
            case 'reviews':
                this.loadReviewsData();
                break;
            case 'analytics':
                this.loadAnalyticsData();
                break;
        }
    }

    loadDashboardData() {
        // Update stats
        this.updateStats();
        
        // Load recent activity
        this.loadRecentActivity();
        
        // Update charts
        this.updateCharts();
    }

    updateStats() {
        const users = dataManager.users;
        const workers = dataManager.workers;
        const jobs = dataManager.jobs;
        const reviews = dataManager.reviews;

        // Calculate average rating
        const avgRating = reviews.length > 0 
            ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
            : '0.0';

        // Update DOM
        document.getElementById('totalUsers').textContent = users.length;
        document.getElementById('totalWorkers').textContent = workers.length;
        document.getElementById('totalJobs').textContent = jobs.length;
        document.getElementById('avgRating').textContent = avgRating;
    }

    loadRecentActivity() {
        const activityList = document.getElementById('recentActivity');
        if (!activityList) return;

        const activities = this.generateRecentActivity();
        
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                </div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `).join('');
    }

    generateRecentActivity() {
        const activities = [];
        const now = new Date();

        // Add user registrations
        dataManager.users.slice(-3).forEach(user => {
            activities.push({
                icon: 'user-plus',
                title: 'New User Registration',
                description: `${user.name} joined as ${user.userType}`,
                time: this.formatTimeAgo(new Date(user.createdAt))
            });
        });

        // Add worker registrations
        dataManager.workers.slice(-2).forEach(worker => {
            activities.push({
                icon: 'hammer',
                title: 'New Worker Added',
                description: `${worker.name} added with skills: ${worker.skills.join(', ')}`,
                time: this.formatTimeAgo(new Date(worker.createdAt))
            });
        });

        // Add reviews
        dataManager.reviews.slice(-2).forEach(review => {
            const worker = dataManager.workers.find(w => w.id === review.workerId);
            activities.push({
                icon: 'star',
                title: 'New Review',
                description: `${review.reviewerName} rated ${worker?.name || 'Unknown'} ${review.rating} stars`,
                time: this.formatTimeAgo(new Date(review.createdAt))
            });
        });

        return activities.sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);
    }

    formatTimeAgo(date) {
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    }

    initializeCharts() {
        // Initialize Chart.js charts
        this.initRegistrationsChart();
        this.initSkillsChart();
        this.initLocationChart();
        this.initRevenueChart();
        this.initEngagementChart();
    }

    initRegistrationsChart() {
        const ctx = document.getElementById('registrationsChart');
        if (!ctx) return;

        this.charts.registrations = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'User Registrations',
                    data: [12, 19, 3, 5, 2, 3],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initSkillsChart() {
        const ctx = document.getElementById('skillsChart');
        if (!ctx) return;

        const skillsData = this.getSkillsDistribution();

        this.charts.skills = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: skillsData.labels,
                datasets: [{
                    data: skillsData.data,
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb',
                        '#f5576c',
                        '#4facfe',
                        '#00f2fe'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    initLocationChart() {
        const ctx = document.getElementById('locationChart');
        if (!ctx) return;

        const locationData = this.getLocationDistribution();

        this.charts.location = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: locationData.labels,
                datasets: [{
                    label: 'Workers by Location',
                    data: locationData.data,
                    backgroundColor: '#667eea'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue (₹)',
                    data: [50000, 75000, 60000, 90000, 80000, 110000],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    initEngagementChart() {
        const ctx = document.getElementById('engagementChart');
        if (!ctx) return;

        this.charts.engagement = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Active Users', 'Job Posts', 'Reviews', 'Messages', 'Searches'],
                datasets: [{
                    label: 'Engagement',
                    data: [85, 70, 60, 80, 90],
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    pointBackgroundColor: '#f59e0b'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    getSkillsDistribution() {
        const skillsCount = {};
        
        dataManager.workers.forEach(worker => {
            worker.skills.forEach(skill => {
                skillsCount[skill] = (skillsCount[skill] || 0) + 1;
            });
        });

        const sortedSkills = Object.entries(skillsCount)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 6);

        return {
            labels: sortedSkills.map(([skill]) => skill),
            data: sortedSkills.map(([, count]) => count)
        };
    }

    getLocationDistribution() {
        const locationCount = {};
        
        dataManager.workers.forEach(worker => {
            const location = worker.location.split(',')[0]; // Get village name
            locationCount[location] = (locationCount[location] || 0) + 1;
        });

        const sortedLocations = Object.entries(locationCount)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5);

        return {
            labels: sortedLocations.map(([location]) => location),
            data: sortedLocations.map(([, count]) => count)
        };
    }

    updateCharts() {
        // Update skills chart
        if (this.charts.skills) {
            const skillsData = this.getSkillsDistribution();
            this.charts.skills.data.labels = skillsData.labels;
            this.charts.skills.data.datasets[0].data = skillsData.data;
            this.charts.skills.update();
        }

        // Update location chart
        if (this.charts.location) {
            const locationData = this.getLocationDistribution();
            this.charts.location.data.labels = locationData.labels;
            this.charts.location.data.datasets[0].data = locationData.data;
            this.charts.location.update();
        }
    }

    loadUsersData() {
        const tbody = document.querySelector('#usersTable tbody');
        if (!tbody) return;

        tbody.innerHTML = dataManager.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="status-badge ${user.userType}">${user.userType}</span></td>
                <td><span class="status-badge ${user.isActive ? 'active' : 'inactive'}">${user.isActive ? 'Active' : 'Inactive'}</span></td>
                <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.editUser(${user.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteUser(${user.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    loadWorkersData() {
        const tbody = document.querySelector('#workersTable tbody');
        if (!tbody) return;

        tbody.innerHTML = dataManager.workers.map(worker => `
            <tr>
                <td>${worker.id}</td>
                <td>${worker.name}</td>
                <td>${worker.skills.join(', ')}</td>
                <td>${worker.location}</td>
                <td>${worker.rating} ⭐</td>
                <td>${worker.experience}</td>
                <td><span class="status-badge ${worker.availability.toLowerCase()}">${worker.availability}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.editWorker(${worker.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteWorker(${worker.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    loadJobsData() {
        const tbody = document.querySelector('#jobsTable tbody');
        if (!tbody) return;

        tbody.innerHTML = dataManager.jobs.map(job => `
            <tr>
                <td>${job.id}</td>
                <td>${job.title || 'Untitled Job'}</td>
                <td>${job.clientName || 'Unknown'}</td>
                <td>${job.workerName || 'Unassigned'}</td>
                <td><span class="status-badge ${job.status}">${job.status}</span></td>
                <td>₹${job.budget || '0'}</td>
                <td>${new Date(job.createdAt).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view" onclick="adminManager.viewJob(${job.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteJob(${job.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    loadReviewsData() {
        const tbody = document.querySelector('#reviewsTable tbody');
        if (!tbody) return;

        tbody.innerHTML = dataManager.reviews.map(review => {
            const worker = dataManager.workers.find(w => w.id === review.workerId);
            return `
                <tr>
                    <td>${review.id}</td>
                    <td>${worker?.name || 'Unknown Worker'}</td>
                    <td>${review.reviewerName}</td>
                    <td>${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</td>
                    <td>${review.comment.substring(0, 50)}${review.comment.length > 50 ? '...' : ''}</td>
                    <td>${new Date(review.createdAt).toLocaleDateString()}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn view" onclick="adminManager.viewReview(${review.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn delete" onclick="adminManager.deleteReview(${review.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    loadAnalyticsData() {
        this.loadTopWorkers();
    }

    loadTopWorkers() {
        const topWorkersContainer = document.getElementById('topWorkers');
        if (!topWorkersContainer) return;

        const topWorkers = dataManager.workers
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 5);

        topWorkersContainer.innerHTML = topWorkers.map((worker, index) => `
            <div class="top-worker-item">
                <div class="worker-rank">${index + 1}</div>
                <div class="worker-info">
                    <h4>${worker.name}</h4>
                    <p>${worker.skills.join(', ')}</p>
                </div>
                <div class="worker-stats">
                    <div class="rating">${worker.rating} ⭐</div>
                    <div class="jobs">${worker.experience}</div>
                </div>
            </div>
        `).join('');
    }

    loadAllData() {
        this.loadUsersData();
        this.loadWorkersData();
        this.loadJobsData();
        this.loadReviewsData();
        this.loadTopWorkers();
    }

    // Modal functions
    openAddUserModal() {
        document.getElementById('addUserModal').style.display = 'block';
    }

    openAddWorkerModal() {
        document.getElementById('addWorkerModal').style.display = 'block';
    }

    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    // Form handlers
    handleAddUser(form) {
        const formData = new FormData(form);
        const userData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            userType: formData.get('userType'),
            skills: formData.get('skills') ? formData.get('skills').split(',').map(s => s.trim()) : []
        };

        dataManager.addUser(userData);
        this.loadUsersData();
        this.updateStats();
        this.closeModal('addUserModal');
        form.reset();
        
        if (window.notificationManager) {
            window.notificationManager.show('User added successfully!', 'success');
        }
    }

    handleAddWorker(form) {
        const formData = new FormData(form);
        const workerData = {
            name: formData.get('name'),
            location: formData.get('location'),
            skills: formData.get('skills').split(',').map(s => s.trim()),
            experience: formData.get('experience'),
            phone: formData.get('phone'),
            description: formData.get('description'),
            priceRange: {
                min: parseInt(formData.get('minPrice')),
                max: parseInt(formData.get('maxPrice'))
            },
            availability: 'Available'
        };

        dataManager.addWorker(workerData);
        this.loadWorkersData();
        this.updateStats();
        this.updateCharts();
        this.closeModal('addWorkerModal');
        form.reset();
        
        if (window.notificationManager) {
            window.notificationManager.show('Worker added successfully!', 'success');
        }
    }

    handleSaveSettings(form) {
        const formData = new FormData(form);
        const settings = {
            siteName: formData.get('siteName'),
            siteDescription: formData.get('siteDescription'),
            contactEmail: formData.get('contactEmail')
        };

        // Save settings to localStorage
        LocalStorageManager.setItem('skillmitra_settings', settings);
        
        if (window.notificationManager) {
            window.notificationManager.show('Settings saved successfully!', 'success');
        }
    }

    // CRUD operations
    editUser(userId) {
        const user = dataManager.users.find(u => u.id === userId);
        if (!user) return;

        const name = prompt('User name', user.name);
        if (name === null) return;
        const phone = prompt('Phone number', user.phone || '');
        if (phone === null) return;

        dataManager.updateUser(userId, { name: name.trim(), phone: phone.trim() });
        this.loadUsersData();
        this.updateStats();
        if (window.notificationManager) {
            window.notificationManager.show('User updated successfully!', 'success');
        }
    }

    deleteUser(userId) {
        if (confirm('Are you sure you want to delete this user?')) {
            const index = dataManager.users.findIndex(u => u.id === userId);
            if (index !== -1) {
                dataManager.users.splice(index, 1);
                dataManager.saveUsers();
                this.loadUsersData();
                this.updateStats();
                
                if (window.notificationManager) {
                    window.notificationManager.show('User deleted successfully!', 'success');
                }
            }
        }
    }

    editWorker(workerId) {
        const worker = dataManager.workers.find(w => w.id === workerId);
        if (!worker) return;

        const location = prompt('Worker location', worker.location);
        if (location === null) return;
        const phone = prompt('Phone number', worker.phone || '');
        if (phone === null) return;

        dataManager.updateWorker(workerId, { location: location.trim(), phone: phone.trim() });
        this.loadWorkersData();
        this.updateStats();
        if (window.notificationManager) {
            window.notificationManager.show('Worker updated successfully!', 'success');
        }
    }

    deleteWorker(workerId) {
        if (confirm('Are you sure you want to delete this worker?')) {
            const deleted = dataManager.deleteWorker(workerId);
            if (deleted) {
                this.loadWorkersData();
                this.updateStats();
                this.updateCharts();
                
                if (window.notificationManager) {
                    window.notificationManager.show('Worker deleted successfully!', 'success');
                }
            }
        }
    }

    viewJob(jobId) {
        const job = dataManager.jobs.find(j => j.id === jobId);
        if (!job) return;

        alert(`${job.title}\n\n${job.description || 'No description'}\nLocation: ${job.location || 'Not specified'}\nBudget: ₹${job.budget || 0}`);
    }

    deleteJob(jobId) {
        if (confirm('Are you sure you want to delete this job?')) {
            const index = dataManager.jobs.findIndex(j => j.id === jobId);
            if (index !== -1) {
                dataManager.jobs.splice(index, 1);
                dataManager.saveJobs();
                this.loadJobsData();
                this.updateStats();
                
                if (window.notificationManager) {
                    window.notificationManager.show('Job deleted successfully!', 'success');
                }
            }
        }
    }

    viewReview(reviewId) {
        const review = dataManager.reviews.find(r => r.id === reviewId);
        if (!review) return;

        alert(`${review.reviewerName}: ${review.rating}/5\n\n${review.comment}`);
    }

    deleteReview(reviewId) {
        if (confirm('Are you sure you want to delete this review?')) {
            const index = dataManager.reviews.findIndex(r => r.id === reviewId);
            if (index !== -1) {
                dataManager.reviews.splice(index, 1);
                dataManager.saveReviews();
                this.loadReviewsData();
                this.updateStats();
                
                if (window.notificationManager) {
                    window.notificationManager.show('Review deleted successfully!', 'success');
                }
            }
        }
    }

    // Search functionality
    handleSearch(query) {
        if (!query.trim()) {
            this.loadAllData();
            return;
        }

        const lowerQuery = query.toLowerCase();
        
        // Filter based on current section
        switch (this.currentSection) {
            case 'users':
                this.filterUsers(lowerQuery);
                break;
            case 'workers':
                this.filterWorkers(lowerQuery);
                break;
            case 'jobs':
                this.filterJobs(lowerQuery);
                break;
            case 'reviews':
                this.filterReviews(lowerQuery);
                break;
        }
    }

    filterUsers(query) {
        const filteredUsers = dataManager.users.filter(user => 
            user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.userType.toLowerCase().includes(query)
        );
        
        const tbody = document.querySelector('#usersTable tbody');
        if (tbody) {
            tbody.innerHTML = filteredUsers.map(user => `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td><span class="status-badge ${user.userType}">${user.userType}</span></td>
                    <td><span class="status-badge ${user.isActive ? 'active' : 'inactive'}">${user.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn edit" onclick="adminManager.editUser(${user.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete" onclick="adminManager.deleteUser(${user.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    }

    filterWorkers(query) {
        const filteredWorkers = dataManager.workers.filter(worker => 
            worker.name.toLowerCase().includes(query) ||
            worker.location.toLowerCase().includes(query) ||
            worker.skills.some(skill => skill.toLowerCase().includes(query))
        );
        
        const tbody = document.querySelector('#workersTable tbody');
        if (tbody) {
            tbody.innerHTML = filteredWorkers.map(worker => `
                <tr>
                    <td>${worker.id}</td>
                    <td>${worker.name}</td>
                    <td>${worker.skills.join(', ')}</td>
                    <td>${worker.location}</td>
                    <td>${worker.rating} ⭐</td>
                    <td>${worker.experience}</td>
                    <td><span class="status-badge ${worker.availability.toLowerCase()}">${worker.availability}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn edit" onclick="adminManager.editWorker(${worker.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete" onclick="adminManager.deleteWorker(${worker.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    }

    filterJobs(query) {
        const filteredJobs = dataManager.jobs.filter(job => 
            (job.title && job.title.toLowerCase().includes(query)) ||
            (job.clientName && job.clientName.toLowerCase().includes(query)) ||
            (job.workerName && job.workerName.toLowerCase().includes(query))
        );
        
        const tbody = document.querySelector('#jobsTable tbody');
        if (tbody) {
            tbody.innerHTML = filteredJobs.map(job => `
                <tr>
                    <td>${job.id}</td>
                    <td>${job.title || 'Untitled Job'}</td>
                    <td>${job.clientName || 'Unknown'}</td>
                    <td>${job.workerName || 'Unassigned'}</td>
                    <td><span class="status-badge ${job.status}">${job.status}</span></td>
                    <td>₹${job.budget || '0'}</td>
                    <td>${new Date(job.createdAt).toLocaleDateString()}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn view" onclick="adminManager.viewJob(${job.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn delete" onclick="adminManager.deleteJob(${job.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    }

    filterReviews(query) {
        const filteredReviews = dataManager.reviews.filter(review => 
            review.reviewerName.toLowerCase().includes(query) ||
            review.comment.toLowerCase().includes(query)
        );
        
        const tbody = document.querySelector('#reviewsTable tbody');
        if (tbody) {
            tbody.innerHTML = filteredReviews.map(review => {
                const worker = dataManager.workers.find(w => w.id === review.workerId);
                return `
                    <tr>
                        <td>${review.id}</td>
                        <td>${worker?.name || 'Unknown Worker'}</td>
                        <td>${review.reviewerName}</td>
                        <td>${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</td>
                        <td>${review.comment.substring(0, 50)}${review.comment.length > 50 ? '...' : ''}</td>
                        <td>${new Date(review.createdAt).toLocaleDateString()}</td>
                        <td>
                            <div class="action-buttons">
                                <button class="action-btn view" onclick="adminManager.viewReview(${review.id})">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="action-btn delete" onclick="adminManager.deleteReview(${review.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }
    }
}

// Initialize admin authentication and dashboard only after login
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'SkillMitra@2026';

document.addEventListener('DOMContentLoaded', () => {
    const loginScreen = document.getElementById('adminLogin');
    const loginForm = document.getElementById('adminLoginForm');
    const loginError = document.getElementById('adminLoginError');
    const adminContainer = document.getElementById('adminContainer');
    const logoutButton = document.getElementById('adminLogout');

    const showDashboard = () => {
        if (loginScreen) loginScreen.style.display = 'none';
        if (adminContainer) adminContainer.hidden = false;
        if (!window.adminManager) window.adminManager = new AdminManager();
    };

    const showLogin = () => {
        if (loginScreen) loginScreen.style.display = 'grid';
        if (adminContainer) adminContainer.hidden = true;
        sessionStorage.removeItem('skillmitra_admin_session');
        document.getElementById('adminUsername')?.focus();
    };

    if (sessionStorage.getItem('skillmitra_admin_session') === 'authenticated') {
        showDashboard();
    } else {
        showLogin();
    }

    loginForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(loginForm);
        const username = formData.get('username').trim();
        const password = formData.get('password');

        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            sessionStorage.setItem('skillmitra_admin_session', 'authenticated');
            loginError.textContent = '';
            loginForm.reset();
            showDashboard();
        } else {
            loginError.textContent = 'Invalid username or password.';
        }
    });

    logoutButton?.addEventListener('click', showLogin);
});
