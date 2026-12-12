// Service Worker for SkillMitra PWA

const CACHE_NAME = 'skillmitra-v1.0.0';
const STATIC_CACHE = 'skillmitra-static-v1';
const DYNAMIC_CACHE = 'skillmitra-dynamic-v1';

// Files to cache for offline functionality
const STATIC_FILES = [
    '/',
    '/index.html',
    '/admin.html',
    '/style.css',
    '/admin.css',
    '/script.js',
    '/admin.js',
    '/manifest.json',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

// Install event - cache static files
self.addEventListener('install', (event) => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then((cache) => {
                console.log('Service Worker: Caching static files');
                return cache.addAll(STATIC_FILES);
            })
            .then(() => {
                console.log('Service Worker: Static files cached successfully');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('Service Worker: Error caching static files', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                            console.log('Service Worker: Deleting old cache', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker: Activated successfully');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Handle different types of requests
    if (request.method === 'GET') {
        // Static files - cache first strategy
        if (isStaticFile(request.url)) {
            event.respondWith(cacheFirst(request));
        }
        // API calls - network first strategy
        else if (isApiCall(request.url)) {
            event.respondWith(networkFirst(request));
        }
        // Other requests - cache first with network fallback
        else {
            event.respondWith(cacheFirst(request));
        }
    }
    // Handle POST requests (form submissions, etc.)
    else if (request.method === 'POST') {
        event.respondWith(networkOnly(request));
    }
});

// Cache first strategy - check cache first, then network
async function cacheFirst(request) {
    try {
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            console.log('Service Worker: Serving from cache', request.url);
            return cachedResponse;
        }
        
        console.log('Service Worker: Fetching from network', request.url);
        const networkResponse = await fetch(request);
        
        // Cache successful responses
        if (networkResponse.ok) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.error('Service Worker: Error in cacheFirst', error);
        
        // Return offline page for navigation requests
        if (request.destination === 'document') {
            return caches.match('/offline.html') || new Response('Offline', {
                status: 503,
                statusText: 'Service Unavailable'
            });
        }
        
        throw error;
    }
}

// Network first strategy - try network first, then cache
async function networkFirst(request) {
    try {
        console.log('Service Worker: Fetching from network first', request.url);
        const networkResponse = await fetch(request);
        
        // Cache successful responses
        if (networkResponse.ok) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('Service Worker: Network failed, trying cache', request.url);
        const cachedResponse = await caches.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // Return offline data for API calls
        if (isApiCall(request.url)) {
            return new Response(JSON.stringify({
                error: 'Offline',
                message: 'You are currently offline. Some features may not be available.',
                data: getOfflineData(request.url)
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }
        
        throw error;
    }
}

// Network only strategy - always try network
async function networkOnly(request) {
    try {
        return await fetch(request);
    } catch (error) {
        console.error('Service Worker: Network only request failed', error);
        throw error;
    }
}

// Helper functions
function isStaticFile(url) {
    return url.includes('.css') || 
           url.includes('.js') || 
           url.includes('.html') || 
           url.includes('.png') || 
           url.includes('.jpg') || 
           url.includes('.jpeg') || 
           url.includes('.gif') || 
           url.includes('.svg') ||
           url.includes('font-awesome') ||
           url.includes('chart.js');
}

function isApiCall(url) {
    return url.includes('/api/') || 
           url.includes('jsonplaceholder') ||
           url.includes('api.');
}

function getOfflineData(url) {
    // Return cached data for offline mode
    if (url.includes('workers')) {
        return {
            workers: [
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
                    availability: "Available"
                }
            ]
        };
    }
    
    return { message: 'Offline mode - limited data available' };
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
    console.log('Service Worker: Background sync triggered', event.tag);
    
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    try {
        // Sync offline actions when back online
        const offlineActions = await getOfflineActions();
        
        for (const action of offlineActions) {
            try {
                await syncAction(action);
                await removeOfflineAction(action.id);
            } catch (error) {
                console.error('Service Worker: Failed to sync action', action, error);
            }
        }
    } catch (error) {
        console.error('Service Worker: Background sync failed', error);
    }
}

async function getOfflineActions() {
    // Get offline actions from IndexedDB or localStorage
    return JSON.parse(localStorage.getItem('offlineActions') || '[]');
}

async function syncAction(action) {
    // Sync individual action to server
    const response = await fetch(action.url, {
        method: action.method,
        headers: action.headers,
        body: action.body
    });
    
    if (!response.ok) {
        throw new Error(`Sync failed: ${response.status}`);
    }
    
    return response;
}

async function removeOfflineAction(actionId) {
    // Remove synced action from offline storage
    const actions = await getOfflineActions();
    const filteredActions = actions.filter(action => action.id !== actionId);
    localStorage.setItem('offlineActions', JSON.stringify(filteredActions));
}

// Push notifications
self.addEventListener('push', (event) => {
    console.log('Service Worker: Push notification received');
    
    const options = {
        body: event.data ? event.data.text() : 'New notification from SkillMitra',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-72x72.png',
        vibrate: [200, 100, 200],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'View Details',
                icon: '/icons/icon-72x72.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/icons/icon-72x72.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('SkillMitra', options)
    );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
    console.log('Service Worker: Notification clicked');
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    } else if (event.action === 'close') {
        // Just close the notification
        return;
    } else {
        // Default action - open the app
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message handler for communication with main thread
self.addEventListener('message', (event) => {
    console.log('Service Worker: Message received', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
    
    if (event.data && event.data.type === 'CACHE_URLS') {
        event.waitUntil(
            caches.open(DYNAMIC_CACHE)
                .then(cache => cache.addAll(event.data.urls))
        );
    }
});

// Periodic background sync (if supported)
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'content-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

// Error handling
self.addEventListener('error', (event) => {
    console.error('Service Worker: Error occurred', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
    console.error('Service Worker: Unhandled promise rejection', event.reason);
});

console.log('Service Worker: Loaded successfully');
