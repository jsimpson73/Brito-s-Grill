# Brito's Grill - Taco Truck Website

A dynamic, responsive website for Brito's Grill taco truck featuring a password-protected admin panel for managing menu items and location schedules.

## 🌟 Features

### Public Website (index.html)
- **Hero Section**: Eye-catching welcome banner with taco truck imagery
- **Location Schedule**: Dynamic display of weekly truck locations and times
- **Photo Gallery**: Showcase of delicious food items
- **Menu Display**: Organized menu by categories (Tacos, Burritos, Quesadillas, Sides, Drinks)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Navigation**: Easy scrolling between sections

### Admin Panel (admin.html)
- **Password Protection**: Secure login system (default password: `admin123`)
- **Menu Management**: 
  - Add new menu items with name, description, price, and category
  - Edit existing menu items
  - Delete menu items with confirmation
  - Organized by categories
- **Schedule Management**:
  - Add location schedules with day, time, and location
  - Edit existing schedules
  - Delete schedules with confirmation
  - Organized by day of the week
- **Real-time Updates**: All changes appear immediately on the main website
- **User-friendly Interface**: Clean, intuitive forms and controls

## 🚀 Getting Started

### Option 1: Open Directly in Browser
1. Simply open `index.html` in any modern web browser
2. No server required for basic functionality

### Option 2: Run with Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8080

# Using Python 2
python -m SimpleHTTPServer 8080

# Using Node.js
npx http-server -p 8080
```

Then visit: `http://localhost:8080`

## 🔐 Admin Access

1. Navigate to `admin.html` or click "Admin" in the navigation menu
2. Enter the password: `admin123`
3. You'll be logged in and can manage the menu and schedule

### Changing the Admin Password

The password is stored in browser localStorage. To change it:

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Run: `localStorage.setItem('britoAdminPassword', 'your-new-password')`
4. Or modify it directly in Application/Storage tab

## 📁 File Structure

```
brito-grill/
├── index.html          # Main website page
├── admin.html          # Admin panel page
├── README.md           # This file
├── css/
│   └── styles.css      # All styling for the website
├── js/
│   ├── data.js         # Data management and localStorage functions
│   ├── main.js         # Main website functionality
│   └── admin.js        # Admin panel functionality
└── images/             # Folder for custom images (optional)
```

## 💾 Data Storage

The website uses browser **localStorage** to store all data:
- Menu items
- Location schedules
- Admin password

**Important Notes:**
- Data persists in the browser even after closing
- Data is specific to each browser/device
- Clearing browser data will reset everything to defaults
- For production use, consider implementing a backend database

## 🎨 Customization

### Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #d32f2f;      /* Main red color */
    --secondary-color: #ffa726;    /* Orange accent */
    --dark-color: #1a1a1a;         /* Dark text */
    --light-color: #f5f5f5;        /* Light background */
}
```

### Images
- Gallery images use Unsplash URLs by default
- Replace with your own images in the `images/` folder
- Update image paths in `index.html`

### Default Data
Edit default menu and schedule in `js/data.js`:
- `defaultMenu` array for menu items
- `defaultSchedule` array for location schedule

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (< 768px)

## 🔧 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires JavaScript to be enabled.

## 📝 Default Content

### Menu Categories
- Tacos (5 items)
- Burritos (4 items)
- Quesadillas (3 items)
- Sides (3 items)
- Drinks (3 items)

### Schedule
Pre-populated with sample locations for all 7 days of the week.

## 🛠️ Technical Details

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and grid
- **Vanilla JavaScript**: No frameworks required
- **localStorage API**: Client-side data persistence
- **Responsive Design**: Mobile-first approach

## 🚀 Deployment Options

### Static Hosting (Recommended)
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect to Git repository
- **GitHub Pages**: Push to GitHub and enable Pages
- **AWS S3**: Upload as static website

### Traditional Hosting
- Upload all files via FTP to your web host
- Ensure all files maintain their directory structure

## 📞 Support

For questions or issues:
- Check browser console for errors (F12)
- Ensure JavaScript is enabled
- Clear browser cache if updates don't appear
- Verify localStorage is not disabled

## 📄 License

This is a custom website built for Brito's Grill. All rights reserved.

---

**Built with ❤️ for Brito's Grill**