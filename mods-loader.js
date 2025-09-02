// Mods Loader Script
// This script loads mods from a shared JSON file (with localStorage fallback) and displays them on pages

// Fetch mods once and cache in memory. Fallback to localStorage if fetch fails (e.g., file missing or offline).
async function getModsData() {
    if (window.__modsDataCache) {
        return window.__modsDataCache;
    }
    try {
        const base = window.API_BASE || '';
        const response = await fetch(base + '/api/mods', { cache: 'no-store' });
        if (!response.ok) {
            throw new Error('Failed to load mods.json');
        }
        const data = await response.json();
        window.__modsDataCache = Array.isArray(data) ? data : [];
        return window.__modsDataCache;
    } catch (error) {
        const localMods = JSON.parse(localStorage.getItem('mods')) || [];
        window.__modsDataCache = localMods;
        return window.__modsDataCache;
    }
}

async function loadModsForCategory(category) {
    const mods = await getModsData();
    
    // Filter mods by category and sort by ID (newest first)
    const categoryMods = mods.filter(mod => mod.category === category).sort((a, b) => b.id - a.id);
    
    // Find the container where mods should be displayed
    const container = document.querySelector('.release-container');
    
    if (container && categoryMods.length > 0) {
        // Clear existing content
        container.innerHTML = '';
        
        // Add each mod as a card
        categoryMods.forEach(mod => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.cursor = 'pointer';
            
            // Make entire card clickable to go to mod detail page
            card.onclick = () => {
                window.location.href = `mod-detail.html?id=${mod.id}`;
            };
            
            card.innerHTML = `
                <img src="${mod.image}" alt="${mod.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                <h3>${mod.title}</h3>
                ${mod.price > 0 ? `<p class="price">₹${mod.price}</p>` : '<p class="free">FREE</p>'}
                ${mod.gallery && mod.gallery.length > 0 ? `
                    <div class="gallery-preview">
                        <small>Gallery (${mod.gallery.length} images)</small>
                    </div>
                ` : ''}
                <div class="card-overlay">
                    <span class="view-details">Click to view details</span>
                </div>
            `;
            
            container.appendChild(card);
        });
    } else if (container) {
        // Show message if no mods found
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <h3>No mods found for this category</h3>
                <p>Check back later or add some mods through the admin panel!</p>
            </div>
        `;
    }
}

// Function to load all mods (for allmods.html)
async function loadAllMods() {
    const mods = await getModsData();
    const container = document.querySelector('.release-container');
    
    if (container && mods.length > 0) {
        container.innerHTML = '';
        
        // Sort mods by ID (newest first)
        const sortedMods = mods.sort((a, b) => b.id - a.id);
        
        sortedMods.forEach(mod => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.cursor = 'pointer';
            
            // Make entire card clickable to go to mod detail page
            card.onclick = () => {
                window.location.href = `mod-detail.html?id=${mod.id}`;
            };
            
            card.innerHTML = `
                <img src="${mod.image}" alt="${mod.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                <h3>${mod.title}</h3>
                <p class="category-tag">${mod.category.toUpperCase()}</p>
                ${mod.price > 0 ? `<p class="price">₹${mod.price}</p>` : '<p class="free">FREE</p>'}
                <div class="card-overlay">
                    <span class="view-details">Click to view details</span>
                </div>
            `;
            
            container.appendChild(card);
        });
    }
}

// Function to load mods by type (free/paid)
async function loadModsByType(type) {
    const mods = await getModsData();
    const filteredMods = mods.filter(mod => mod.type === type).sort((a, b) => b.id - a.id);
    const container = document.querySelector('.release-container');
    
    if (container && filteredMods.length > 0) {
        container.innerHTML = '';
        
        filteredMods.forEach(mod => {
            const card = document.createElement('div');
            card.className = 'card';
            
            // Make entire card clickable to go to mod detail page
            card.onclick = () => {
                window.location.href = `mod-detail.html?id=${mod.id}`;
            };
            
            card.innerHTML = `
                <img src="${mod.image}" alt="${mod.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                <h3>${mod.title}</h3>
                <p class="category-tag">${mod.category.toUpperCase()}</p>
                ${mod.price > 0 ? `<p class="price">₹${mod.price}</p>` : '<p class="free">FREE</p>'}
                <div class="card-overlay">
                    <span class="view-details">Click to view details</span>
                </div>
            `;
            
            container.appendChild(card);
        });
    } else if (container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <h3>No ${type} mods found</h3>
                <p>Check back later or add some mods through the admin panel!</p>
            </div>
        `;
    }
}

// Function to load new releases for index.html
async function loadNewReleases() {
    const mods = await getModsData();
    const container = document.getElementById('newReleasesContainer');
    
    if (container && mods.length > 0) {
        // Get the 3 most recent mods (newest first)
        const recentMods = mods.slice(-3).reverse();
        
        container.innerHTML = '';
        
        recentMods.forEach(mod => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.cursor = 'pointer';
            
            // Make entire card clickable to go to mod detail page
            card.onclick = () => {
                window.location.href = `mod-detail.html?id=${mod.id}`;
            };
            
            card.innerHTML = `
                <img src="${mod.image}" alt="${mod.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                <h3>${mod.title}</h3>
                ${mod.price > 0 ? `<p class="price">₹${mod.price}</p>` : '<p class="free">FREE</p>'}
                <div class="card-overlay">
                    <span class="view-details">Click to view details</span>
                </div>
            `;
            
            container.appendChild(card);
        });
    } else if (container) {
        // No default cards; keep empty when no data is available
        container.innerHTML = '';
    }
}

// Function to get weekly seed for consistent random selection
function getWeeklySeed() {
    const now = new Date();
    const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    return startOfWeek.getTime();
}

// Function to load random popular mods for index.html (changes weekly)
async function loadPopularMods() {
    const mods = await getModsData();
    const container = document.querySelector('.popular-container');
    
    if (container && mods.length > 0) {
        // Get weekly seed for consistent random selection throughout the week
        const weeklySeed = getWeeklySeed();
        
        // Create a seeded random selection that changes weekly
        const seededMods = [...mods].sort((a, b) => {
            // Use mod ID and weekly seed to create consistent but weekly-changing order
            const hashA = (a.id * weeklySeed) % 1000000;
            const hashB = (b.id * weeklySeed) % 1000000;
            return hashB - hashA;
        });
        
        // Get 6 mods from the seeded selection
        const weeklyMods = seededMods.slice(0, 6);
        
        container.innerHTML = '';
        
        // Weekly rotation happens in background (no timer display)
        
        weeklyMods.forEach(mod => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.cursor = 'pointer';
            
            // Make entire card clickable to go to mod detail page
            card.onclick = () => {
                window.location.href = `mod-detail.html?id=${mod.id}`;
            };
            
            card.innerHTML = `
                <img src="${mod.image}" alt="${mod.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                <h3>${mod.title}</h3>
                <div class="card-overlay">
                    <span class="view-details">Click to view details</span>
                </div>
            `;
            
            container.appendChild(card);
        });
    } else if (container) {
        // No default cards; keep empty when no data is available
        container.innerHTML = '';
    }
}

// Auto-detect page type and load appropriate mods
document.addEventListener('DOMContentLoaded', async function() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('index.html') || currentPage.endsWith('/') || currentPage === '') {
        await loadNewReleases();
        await loadPopularMods();
    } else if (currentPage.includes('car.html')) {
        await loadModsForCategory('car');
    } else if (currentPage.includes('bus.html')) {
        await loadModsForCategory('bus');
    } else if (currentPage.includes('truck.html')) {
        await loadModsForCategory('truck');
    } else if (currentPage.includes('map.html')) {
        await loadModsForCategory('map');
    } else if (currentPage.includes('traffic.html')) {
        await loadModsForCategory('traffic');
    } else if (currentPage.includes('allmods.html')) {
        await loadAllMods();
    } else if (currentPage.includes('free.html')) {
        await loadModsByType('free');
    } else if (currentPage.includes('paid.html')) {
        await loadModsByType('paid');
    }
});
