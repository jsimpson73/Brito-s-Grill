// Admin Panel JavaScript for Brito's Grill

let isAuthenticated = false;
let editingMenuItemId = null;
let editingScheduleItemId = null;

document.addEventListener('DOMContentLoaded', function() {
    // Check if already authenticated
    const authStatus = sessionStorage.getItem('britoAdminAuth');
    if (authStatus === 'true') {
        isAuthenticated = true;
        showAdminPanel();
    }
    
    // Login form handler
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Logout button handler
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Menu form handler
    const menuForm = document.getElementById('menu-form');
    if (menuForm) {
        menuForm.addEventListener('submit', handleMenuSubmit);
    }
    
    // Schedule form handler
    const scheduleForm = document.getElementById('schedule-form');
    if (scheduleForm) {
        scheduleForm.addEventListener('submit', handleScheduleSubmit);
    }
    
    // Cancel buttons
    const cancelMenuBtn = document.getElementById('cancel-menu-btn');
    if (cancelMenuBtn) {
        cancelMenuBtn.addEventListener('click', resetMenuForm);
    }
    
    const cancelScheduleBtn = document.getElementById('cancel-schedule-btn');
    if (cancelScheduleBtn) {
        cancelScheduleBtn.addEventListener('click', resetScheduleForm);
    }
});

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const password = document.getElementById('password').value;
    
    if (checkPassword(password)) {
        isAuthenticated = true;
        sessionStorage.setItem('britoAdminAuth', 'true');
        showAdminPanel();
        showAlert('Login successful!', 'success');
    } else {
        showAlert('Incorrect password. Please try again.', 'error');
    }
}

// Handle logout
function handleLogout() {
    isAuthenticated = false;
    sessionStorage.removeItem('britoAdminAuth');
    document.getElementById('login-container').classList.remove('hidden');
    document.getElementById('admin-panel').classList.add('hidden');
    document.getElementById('password').value = '';
}

// Show admin panel
function showAdminPanel() {
    document.getElementById('login-container').classList.add('hidden');
    document.getElementById('admin-panel').classList.remove('hidden');
    loadMenuItems();
    loadScheduleItems();
}

// Load menu items for admin
function loadMenuItems() {
    const menu = getMenu();
    const menuList = document.getElementById('menu-items-list');
    
    if (!menuList) return;
    
    menuList.innerHTML = '';
    
    // Group by category
    const categories = {};
    menu.forEach(item => {
        if (!categories[item.category]) {
            categories[item.category] = [];
        }
        categories[item.category].push(item);
    });
    
    Object.keys(categories).sort().forEach(category => {
        const categoryHeader = document.createElement('h4');
        categoryHeader.textContent = category;
        categoryHeader.style.marginTop = '1rem';
        categoryHeader.style.color = 'var(--primary-color)';
        menuList.appendChild(categoryHeader);
        
        categories[category].forEach(item => {
            const itemCard = document.createElement('div');
            itemCard.className = 'item-card';
            
            itemCard.innerHTML = `
                <div class="item-card-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <p><strong>$${item.price.toFixed(2)}</strong></p>
                </div>
                <div class="item-card-actions">
                    <button class="btn btn-secondary btn-small" onclick="editMenuItem(${item.id})">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteMenuItemConfirm(${item.id})">Delete</button>
                </div>
            `;
            
            menuList.appendChild(itemCard);
        });
    });
}

// Load schedule items for admin
function loadScheduleItems() {
    const schedule = getSchedule();
    const scheduleList = document.getElementById('schedule-items-list');
    
    if (!scheduleList) return;
    
    scheduleList.innerHTML = '';
    
    // Group by day
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const scheduleByDay = {};
    
    days.forEach(day => {
        scheduleByDay[day] = schedule.filter(item => item.day === day);
    });
    
    days.forEach(day => {
        if (scheduleByDay[day].length > 0) {
            const dayHeader = document.createElement('h4');
            dayHeader.textContent = day;
            dayHeader.style.marginTop = '1rem';
            dayHeader.style.color = 'var(--primary-color)';
            scheduleList.appendChild(dayHeader);
            
            scheduleByDay[day].forEach(item => {
                const itemCard = document.createElement('div');
                itemCard.className = 'item-card';
                
                itemCard.innerHTML = `
                    <div class="item-card-info">
                        <h4>${item.time}</h4>
                        <p>${item.location}</p>
                    </div>
                    <div class="item-card-actions">
                        <button class="btn btn-secondary btn-small" onclick="editScheduleItem(${item.id})">Edit</button>
                        <button class="btn btn-danger btn-small" onclick="deleteScheduleItemConfirm(${item.id})">Delete</button>
                    </div>
                `;
                
                scheduleList.appendChild(itemCard);
            });
        }
    });
}

// Handle menu form submission
function handleMenuSubmit(e) {
    e.preventDefault();
    
    const menuItem = {
        category: document.getElementById('menu-category').value,
        name: document.getElementById('menu-name').value,
        description: document.getElementById('menu-description').value,
        price: parseFloat(document.getElementById('menu-price').value)
    };
    
    if (editingMenuItemId) {
        updateMenuItem(editingMenuItemId, menuItem);
        showAlert('Menu item updated successfully!', 'success');
    } else {
        addMenuItem(menuItem);
        showAlert('Menu item added successfully!', 'success');
    }
    
    resetMenuForm();
    loadMenuItems();
}

// Handle schedule form submission
function handleScheduleSubmit(e) {
    e.preventDefault();
    
    const scheduleItem = {
        day: document.getElementById('schedule-day').value,
        time: document.getElementById('schedule-time').value,
        location: document.getElementById('schedule-location').value
    };
    
    if (editingScheduleItemId) {
        updateScheduleItem(editingScheduleItemId, scheduleItem);
        showAlert('Schedule updated successfully!', 'success');
    } else {
        addScheduleItem(scheduleItem);
        showAlert('Schedule added successfully!', 'success');
    }
    
    resetScheduleForm();
    loadScheduleItems();
}

// Edit menu item
function editMenuItem(id) {
    const menu = getMenu();
    const item = menu.find(i => i.id === id);
    
    if (item) {
        editingMenuItemId = id;
        document.getElementById('menu-category').value = item.category;
        document.getElementById('menu-name').value = item.name;
        document.getElementById('menu-description').value = item.description;
        document.getElementById('menu-price').value = item.price;
        document.getElementById('menu-submit-btn').textContent = 'Update Item';
        document.getElementById('cancel-menu-btn').classList.remove('hidden');
        
        // Scroll to form
        document.getElementById('menu-form').scrollIntoView({ behavior: 'smooth' });
    }
}

// Edit schedule item
function editScheduleItem(id) {
    const schedule = getSchedule();
    const item = schedule.find(i => i.id === id);
    
    if (item) {
        editingScheduleItemId = id;
        document.getElementById('schedule-day').value = item.day;
        document.getElementById('schedule-time').value = item.time;
        document.getElementById('schedule-location').value = item.location;
        document.getElementById('schedule-submit-btn').textContent = 'Update Schedule';
        document.getElementById('cancel-schedule-btn').classList.remove('hidden');
        
        // Scroll to form
        document.getElementById('schedule-form').scrollIntoView({ behavior: 'smooth' });
    }
}

// Delete menu item with confirmation
function deleteMenuItemConfirm(id) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        deleteMenuItem(id);
        loadMenuItems();
        showAlert('Menu item deleted successfully!', 'success');
    }
}

// Delete schedule item with confirmation
function deleteScheduleItemConfirm(id) {
    if (confirm('Are you sure you want to delete this schedule?')) {
        deleteScheduleItem(id);
        loadScheduleItems();
        showAlert('Schedule deleted successfully!', 'success');
    }
}

// Reset menu form
function resetMenuForm() {
    editingMenuItemId = null;
    document.getElementById('menu-form').reset();
    document.getElementById('menu-submit-btn').textContent = 'Add Menu Item';
    document.getElementById('cancel-menu-btn').classList.add('hidden');
}

// Reset schedule form
function resetScheduleForm() {
    editingScheduleItemId = null;
    document.getElementById('schedule-form').reset();
    document.getElementById('schedule-submit-btn').textContent = 'Add Schedule';
    document.getElementById('cancel-schedule-btn').classList.add('hidden');
}

// Show alert message
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.admin-container');
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}