// Sunday Funday - Data Management

class DataManager {
    constructor() {
        this.storageKey = 'sundayFundayData';
        this.initializeData();
    }

    // Initialize default data if none exists
    initializeData() {
        if (!localStorage.getItem(this.storageKey)) {
            const defaultData = {
                menu: {
                    icecream: [
                        {
                            id: 1,
                            name: 'Vanilla Dream',
                            description: 'Classic Madagascar vanilla with real vanilla beans',
                            price: '$4.50',
                            category: 'icecream'
                        },
                        {
                            id: 2,
                            name: 'Chocolate Fudge Brownie',
                            description: 'Rich chocolate ice cream with fudge brownie chunks',
                            price: '$5.00',
                            category: 'icecream'
                        },
                        {
                            id: 3,
                            name: 'Strawberry Fields',
                            description: 'Fresh strawberry ice cream with real fruit pieces',
                            price: '$4.75',
                            category: 'icecream'
                        },
                        {
                            id: 4,
                            name: 'Mint Chocolate Chip',
                            description: 'Refreshing mint with premium chocolate chips',
                            price: '$4.75',
                            category: 'icecream'
                        },
                        {
                            id: 5,
                            name: 'Salted Caramel Swirl',
                            description: 'Sweet and salty caramel with ribbon swirls',
                            price: '$5.25',
                            category: 'icecream'
                        }
                    ],
                    churros: [
                        {
                            id: 6,
                            name: 'Classic Churros',
                            description: 'Traditional cinnamon sugar churros, freshly made',
                            price: '$3.50',
                            category: 'churros'
                        },
                        {
                            id: 7,
                            name: 'Chocolate Filled Churros',
                            description: 'Churros filled with rich chocolate ganache',
                            price: '$4.50',
                            category: 'churros'
                        },
                        {
                            id: 8,
                            name: 'Dulce de Leche Churros',
                            description: 'Churros with sweet caramel filling',
                            price: '$4.50',
                            category: 'churros'
                        }
                    ],
                    horchata: [
                        {
                            id: 9,
                            name: 'Traditional Horchata',
                            description: 'Homemade rice milk with cinnamon and vanilla',
                            price: '$3.00',
                            category: 'horchata'
                        },
                        {
                            id: 10,
                            name: 'Strawberry Horchata',
                            description: 'Classic horchata with fresh strawberry blend',
                            price: '$3.50',
                            category: 'horchata'
                        }
                    ]
                },
                promotions: [
                    {
                        id: 1,
                        title: 'Happy Hour Special',
                        description: 'Get 20% off all ice cream flavors between 2-4 PM every weekday!',
                        active: true
                    },
                    {
                        id: 2,
                        title: 'Family Bundle',
                        description: '4 scoops of ice cream + 6 churros + 2 horchatas for just $25',
                        active: true
                    }
                ],
                events: [
                    {
                        id: 1,
                        title: 'Ice Cream Social',
                        description: 'Join us for our monthly ice cream social with live music and special flavors!',
                        date: '2025-11-15',
                        active: true
                    },
                    {
                        id: 2,
                        title: 'Churro Making Workshop',
                        description: 'Learn to make authentic churros from our master chef. Limited spots available!',
                        date: '2025-11-22',
                        active: true
                    }
                ],
                gallery: [
                    {
                        id: 1,
                        url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500',
                        alt: 'Delicious ice cream cone'
                    },
                    {
                        id: 2,
                        url: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500',
                        alt: 'Fresh churros'
                    },
                    {
                        id: 3,
                        url: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=500',
                        alt: 'Colorful ice cream scoops'
                    },
                    {
                        id: 4,
                        url: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500',
                        alt: 'Ice cream sundae'
                    }
                ]
            };
            this.saveData(defaultData);
        }
    }

    // Get all data
    getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }

    // Save all data
    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    // Get menu items by category
    getMenuByCategory(category) {
        const data = this.getData();
        return data.menu[category] || [];
    }

    // Get all menu items
    getAllMenu() {
        const data = this.getData();
        return data.menu;
    }

    // Add menu item
    addMenuItem(item) {
        const data = this.getData();
        const category = item.category;
        
        if (!data.menu[category]) {
            data.menu[category] = [];
        }
        
        // Generate new ID
        const allItems = Object.values(data.menu).flat();
        const maxId = allItems.length > 0 ? Math.max(...allItems.map(i => i.id)) : 0;
        item.id = maxId + 1;
        
        data.menu[category].push(item);
        this.saveData(data);
        return item;
    }

    // Update menu item
    updateMenuItem(id, updatedItem) {
        const data = this.getData();
        const category = updatedItem.category;
        
        const index = data.menu[category].findIndex(item => item.id === id);
        if (index !== -1) {
            data.menu[category][index] = { ...updatedItem, id };
            this.saveData(data);
            return true;
        }
        return false;
    }

    // Delete menu item
    deleteMenuItem(id, category) {
        const data = this.getData();
        data.menu[category] = data.menu[category].filter(item => item.id !== id);
        this.saveData(data);
    }

    // Get promotions
    getPromotions() {
        const data = this.getData();
        return data.promotions || [];
    }

    // Add promotion
    addPromotion(promotion) {
        const data = this.getData();
        const maxId = data.promotions.length > 0 ? Math.max(...data.promotions.map(p => p.id)) : 0;
        promotion.id = maxId + 1;
        promotion.active = true;
        data.promotions.push(promotion);
        this.saveData(data);
        return promotion;
    }

    // Update promotion
    updatePromotion(id, updatedPromotion) {
        const data = this.getData();
        const index = data.promotions.findIndex(p => p.id === id);
        if (index !== -1) {
            data.promotions[index] = { ...updatedPromotion, id };
            this.saveData(data);
            return true;
        }
        return false;
    }

    // Delete promotion
    deletePromotion(id) {
        const data = this.getData();
        data.promotions = data.promotions.filter(p => p.id !== id);
        this.saveData(data);
    }

    // Get events
    getEvents() {
        const data = this.getData();
        return data.events || [];
    }

    // Add event
    addEvent(event) {
        const data = this.getData();
        const maxId = data.events.length > 0 ? Math.max(...data.events.map(e => e.id)) : 0;
        event.id = maxId + 1;
        event.active = true;
        data.events.push(event);
        this.saveData(data);
        return event;
    }

    // Update event
    updateEvent(id, updatedEvent) {
        const data = this.getData();
        const index = data.events.findIndex(e => e.id === id);
        if (index !== -1) {
            data.events[index] = { ...updatedEvent, id };
            this.saveData(data);
            return true;
        }
        return false;
    }

    // Delete event
    deleteEvent(id) {
        const data = this.getData();
        data.events = data.events.filter(e => e.id !== id);
        this.saveData(data);
    }

    // Get gallery images
    getGallery() {
        const data = this.getData();
        return data.gallery || [];
    }

    // Add gallery image
    addGalleryImage(image) {
        const data = this.getData();
        const maxId = data.gallery.length > 0 ? Math.max(...data.gallery.map(g => g.id)) : 0;
        image.id = maxId + 1;
        data.gallery.push(image);
        this.saveData(data);
        return image;
    }

    // Delete gallery image
    deleteGalleryImage(id) {
        const data = this.getData();
        data.gallery = data.gallery.filter(g => g.id !== id);
        this.saveData(data);
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataManager;
}