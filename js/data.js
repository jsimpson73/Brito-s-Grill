// Data Management for Brito's Grill

// Initialize default data if not exists
function initializeData() {
    // Check if data exists in localStorage
    if (!localStorage.getItem('britoMenu')) {
        const defaultMenu = [
            {
                id: 1,
                category: 'Tacos',
                name: 'Carne Asada Taco',
                description: 'Grilled marinated steak with cilantro, onions, and lime',
                price: 3.50
            },
            {
                id: 2,
                category: 'Tacos',
                name: 'Al Pastor Taco',
                description: 'Marinated pork with pineapple, cilantro, and onions',
                price: 3.50
            },
            {
                id: 3,
                category: 'Tacos',
                name: 'Pollo Asado Taco',
                description: 'Grilled chicken with fresh toppings',
                price: 3.25
            },
            {
                id: 4,
                category: 'Tacos',
                name: 'Carnitas Taco',
                description: 'Slow-cooked pork with traditional seasonings',
                price: 3.50
            },
            {
                id: 5,
                category: 'Tacos',
                name: 'Fish Taco',
                description: 'Crispy battered fish with cabbage slaw and chipotle mayo',
                price: 4.00
            },
            {
                id: 6,
                category: 'Burritos',
                name: 'California Burrito',
                description: 'Carne asada, fries, cheese, sour cream, and guacamole',
                price: 9.99
            },
            {
                id: 7,
                category: 'Burritos',
                name: 'Bean & Cheese Burrito',
                description: 'Refried beans and melted cheese',
                price: 6.99
            },
            {
                id: 8,
                category: 'Burritos',
                name: 'Chicken Burrito',
                description: 'Grilled chicken, rice, beans, cheese, and salsa',
                price: 8.99
            },
            {
                id: 9,
                category: 'Burritos',
                name: 'Veggie Burrito',
                description: 'Grilled vegetables, rice, beans, and guacamole',
                price: 7.99
            },
            {
                id: 10,
                category: 'Quesadillas',
                name: 'Cheese Quesadilla',
                description: 'Melted cheese in a grilled flour tortilla',
                price: 5.99
            },
            {
                id: 11,
                category: 'Quesadillas',
                name: 'Chicken Quesadilla',
                description: 'Grilled chicken and cheese',
                price: 7.99
            },
            {
                id: 12,
                category: 'Quesadillas',
                name: 'Carne Asada Quesadilla',
                description: 'Grilled steak and cheese',
                price: 8.99
            },
            {
                id: 13,
                category: 'Sides',
                name: 'Chips & Guacamole',
                description: 'Fresh tortilla chips with homemade guacamole',
                price: 5.99
            },
            {
                id: 14,
                category: 'Sides',
                name: 'Chips & Salsa',
                description: 'Fresh tortilla chips with house salsa',
                price: 3.99
            },
            {
                id: 15,
                category: 'Sides',
                name: 'Rice & Beans',
                description: 'Mexican rice and refried beans',
                price: 3.99
            },
            {
                id: 16,
                category: 'Drinks',
                name: 'Horchata',
                description: 'Traditional rice-based drink',
                price: 2.99
            },
            {
                id: 17,
                category: 'Drinks',
                name: 'Jamaica',
                description: 'Hibiscus flower tea',
                price: 2.99
            },
            {
                id: 18,
                category: 'Drinks',
                name: 'Soft Drinks',
                description: 'Coke, Sprite, or Fanta',
                price: 1.99
            }
        ];
        localStorage.setItem('britoMenu', JSON.stringify(defaultMenu));
    }

    if (!localStorage.getItem('britoSchedule')) {
        const defaultSchedule = [
            {
                id: 1,
                day: 'Monday',
                time: '11:00 AM - 3:00 PM',
                location: 'Downtown Plaza - 5th & Main St'
            },
            {
                id: 2,
                day: 'Monday',
                time: '5:00 PM - 9:00 PM',
                location: 'Business District - Oak Ave & 2nd St'
            },
            {
                id: 3,
                day: 'Tuesday',
                time: '11:00 AM - 3:00 PM',
                location: 'City Park - North Entrance'
            },
            {
                id: 4,
                day: 'Tuesday',
                time: '5:00 PM - 9:00 PM',
                location: 'University Campus - Student Center'
            },
            {
                id: 5,
                day: 'Wednesday',
                time: '11:00 AM - 3:00 PM',
                location: 'Tech Hub - Innovation Drive'
            },
            {
                id: 6,
                day: 'Wednesday',
                time: '5:00 PM - 9:00 PM',
                location: 'Shopping Center - Maple Street'
            },
            {
                id: 7,
                day: 'Thursday',
                time: '11:00 AM - 3:00 PM',
                location: 'Downtown Plaza - 5th & Main St'
            },
            {
                id: 8,
                day: 'Thursday',
                time: '5:00 PM - 9:00 PM',
                location: 'Riverside Park - West Side'
            },
            {
                id: 9,
                day: 'Friday',
                time: '11:00 AM - 3:00 PM',
                location: 'Business District - Oak Ave & 2nd St'
            },
            {
                id: 10,
                day: 'Friday',
                time: '5:00 PM - 10:00 PM',
                location: 'Entertainment District - Broadway'
            },
            {
                id: 11,
                day: 'Saturday',
                time: '12:00 PM - 10:00 PM',
                location: 'Farmers Market - Central Square'
            },
            {
                id: 12,
                day: 'Sunday',
                time: '12:00 PM - 8:00 PM',
                location: 'City Park - South Entrance'
            }
        ];
        localStorage.setItem('britoSchedule', JSON.stringify(defaultSchedule));
    }

    // Set default admin password if not exists
    if (!localStorage.getItem('britoAdminPassword')) {
        localStorage.setItem('britoAdminPassword', 'admin123');
    }
}

// Menu Functions
function getMenu() {
    const menu = localStorage.getItem('britoMenu');
    return menu ? JSON.parse(menu) : [];
}

function saveMenu(menu) {
    localStorage.setItem('britoMenu', JSON.stringify(menu));
}

function addMenuItem(item) {
    const menu = getMenu();
    const newId = menu.length > 0 ? Math.max(...menu.map(i => i.id)) + 1 : 1;
    item.id = newId;
    menu.push(item);
    saveMenu(menu);
    return item;
}

function updateMenuItem(id, updatedItem) {
    const menu = getMenu();
    const index = menu.findIndex(item => item.id === id);
    if (index !== -1) {
        menu[index] = { ...menu[index], ...updatedItem };
        saveMenu(menu);
        return menu[index];
    }
    return null;
}

function deleteMenuItem(id) {
    const menu = getMenu();
    const filteredMenu = menu.filter(item => item.id !== id);
    saveMenu(filteredMenu);
}

// Schedule Functions
function getSchedule() {
    const schedule = localStorage.getItem('britoSchedule');
    return schedule ? JSON.parse(schedule) : [];
}

function saveSchedule(schedule) {
    localStorage.setItem('britoSchedule', JSON.stringify(schedule));
}

function addScheduleItem(item) {
    const schedule = getSchedule();
    const newId = schedule.length > 0 ? Math.max(...schedule.map(i => i.id)) + 1 : 1;
    item.id = newId;
    schedule.push(item);
    saveSchedule(schedule);
    return item;
}

function updateScheduleItem(id, updatedItem) {
    const schedule = getSchedule();
    const index = schedule.findIndex(item => item.id === id);
    if (index !== -1) {
        schedule[index] = { ...schedule[index], ...updatedItem };
        saveSchedule(schedule);
        return schedule[index];
    }
    return null;
}

function deleteScheduleItem(id) {
    const schedule = getSchedule();
    const filteredSchedule = schedule.filter(item => item.id !== id);
    saveSchedule(filteredSchedule);
}

// Admin Authentication
function checkPassword(password) {
    const storedPassword = localStorage.getItem('britoAdminPassword');
    return password === storedPassword;
}

function changePassword(newPassword) {
    localStorage.setItem('britoAdminPassword', newPassword);
}

// Initialize data on load
initializeData();