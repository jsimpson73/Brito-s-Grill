// Data Management for Brito's Grill

// Initialize default data if not exists
function initializeData() {
    // Check if data exists in localStorage
    if (!localStorage.getItem('britoMenu')) {
        const defaultMenu = [
            {
                id: 1,
                category: 'Tacos',
                name: 'Tostada',
                description: 'Choice of: Steak, Pork, Ground Beef or Chicken',
                price: 7.50
            },
            {
                id: 2,
                category: 'Tacos',
                name: 'Taco',
                description: 'Choice of: Steak, Pork, Ground Beef or Chicken',
                price: 4.00
            },
            {
                id: 3,
                category: 'Burritos',
                name: 'Burrito',
                description: 'Choice of: Steak, Pork, Ground Beef or Chicken',
                price: 7.00
            },
            {
                id: 4,
                category: 'Burritos',
                name: 'Burrito Bowl',
                description: 'Choice of: Steak, Pork, Ground Beef or Chicken',
                price: 8.00
            },
            {
                id: 5,
                category: 'Burritos',
                name: 'Quesadilla',
                description: 'Choice of: Steak, Pork, Ground Beef or Chicken',
                price: 7.00
            },
            {
                id: 6,
                category: 'Burritos',
                name: 'Bad Ass Burrito',
                description: 'With Rice & Beans',
                price: 9.00
            },
            {
                id: 7,
                category: 'Nachos',
                name: 'Bad Ass Nacho',
                description: 'With Homemade Chips',
                price: 9.00
            },
            {
                id: 8,
                category: 'Nachos',
                name: 'Loaded Nachos',
                description: 'With Homemade Chips',
                price: 7.00
            },
            {
                id: 9,
                category: 'Nachos',
                name: 'Meat Nachos',
                description: 'Choice of: Steak, Pork, Ground Beef or Chicken',
                price: 7.00
            },
            {
                id: 10,
                category: 'Wraps',
                name: 'Chicken Bacon Ranch Wrap',
                description: 'With Rice & Beans',
                price: 8.00
            },
            {
                id: 11,
                category: 'Wraps',
                name: 'Steak Dinner (with Rice & Beans)',
                description: 'With Rice & Beans',
                price: 8.00
            },
            {
                id: 12,
                category: 'Wraps',
                name: 'Taco Dinner (with Rice & Beans)',
                description: 'With Rice & Beans',
                price: 8.00
            },
            {
                id: 13,
                category: 'Quesadillas',
                name: 'Cheese Quesadilla',
                description: 'Plain cheese quesadilla',
                price: 5.00
            },
            {
                id: 14,
                category: 'Quesadillas',
                name: 'Chicken Quesadilla',
                description: 'With chicken',
                price: 7.00
            },
            {
                id: 15,
                category: 'Quesadillas',
                name: 'Steak Quesadilla',
                description: 'With steak',
                price: 8.00
            },
            {
                id: 16,
                category: 'Quesadillas',
                name: 'Fajita Quesadilla',
                description: 'With fajita vegetables',
                price: 8.00
            },
            {
                id: 17,
                category: 'Quesadillas',
                name: 'Fajita Burrito',
                description: 'With fajita vegetables',
                price: 8.00
            },
            {
                id: 18,
                category: 'Specialty',
                name: 'Chicken Chipotle Wrap',
                description: 'Spicy chipotle chicken wrap',
                price: 8.00
            },
            {
                id: 19,
                category: 'Specialty',
                name: 'Torta',
                description: 'Mexican sandwich',
                price: 8.00
            },
            {
                id: 20,
                category: 'Specialty',
                name: 'Chimichanga Taco',
                description: 'Deep fried taco',
                price: 5.00
            },
            {
                id: 21,
                category: 'Sides',
                name: 'Elotes',
                description: 'Mexican street corn',
                price: 5.00
            },
            {
                id: 22,
                category: 'Sides',
                name: 'Tamales',
                description: 'Traditional tamales',
                price: 5.00
            },
            {
                id: 23,
                category: 'Sides',
                name: 'Elote',
                description: 'Single corn on the cob',
                price: 3.00
            },
            {
                id: 24,
                category: 'Drinks',
                name: 'Pepsi',
                description: 'Pepsi soda',
                price: 1.50
            },
            {
                id: 25,
                category: 'Drinks',
                name: 'Diet Pepsi',
                description: 'Diet Pepsi soda',
                price: 1.50
            },
            {
                id: 26,
                category: 'Drinks',
                name: 'Mountain Dew',
                description: 'Mountain Dew soda',
                price: 1.50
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