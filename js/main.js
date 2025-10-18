// Main JavaScript for Brito's Grill Website

document.addEventListener('DOMContentLoaded', function() {
    // Load and display menu
    loadMenu();
    
    // Load and display schedule
    loadSchedule();
});

// Load and display menu items
function loadMenu() {
    const menu = getMenu();
    const menuContainer = document.getElementById('menu-container');
    
    if (!menuContainer) return;
    
    // Group menu items by category
    const categories = {};
    menu.forEach(item => {
        if (!categories[item.category]) {
            categories[item.category] = [];
        }
        categories[item.category].push(item);
    });
    
    // Clear container
    menuContainer.innerHTML = '';
    
    // Create category sections
    Object.keys(categories).sort().forEach(category => {
        const categorySection = document.createElement('div');
        categorySection.className = 'menu-category';
        
        const categoryTitle = document.createElement('h3');
        categoryTitle.textContent = category;
        categorySection.appendChild(categoryTitle);
        
        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'menu-items';
        
        categories[category].forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            
            menuItem.innerHTML = `
                <div class="menu-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                </div>
                <div class="menu-item-price">$${item.price.toFixed(2)}</div>
            `;
            
            itemsContainer.appendChild(menuItem);
        });
        
        categorySection.appendChild(itemsContainer);
        menuContainer.appendChild(categorySection);
    });
}

// Load and display schedule
function loadSchedule() {
    const schedule = getSchedule();
    const scheduleContainer = document.getElementById('schedule-container');
    
    if (!scheduleContainer) return;
    
    // Group schedule by day
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const scheduleByDay = {};
    
    days.forEach(day => {
        scheduleByDay[day] = schedule.filter(item => item.day === day);
    });
    
    // Clear container
    scheduleContainer.innerHTML = '';
    
    // Create schedule items
    days.forEach(day => {
        if (scheduleByDay[day].length > 0) {
            scheduleByDay[day].forEach(item => {
                const scheduleItem = document.createElement('div');
                scheduleItem.className = 'schedule-item';
                
                scheduleItem.innerHTML = `
                    <h3>${item.day}</h3>
                    <div class="time">${item.time}</div>
                    <div class="location">${item.location}</div>
                `;
                
                scheduleContainer.appendChild(scheduleItem);
            });
        }
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});