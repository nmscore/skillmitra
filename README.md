# SkillMitra - Rural Skills Platform

A comprehensive web application that connects rural skills with local opportunities, built with modern web technologies and advanced features.

Website is running live at:
https://nmscore.github.io/skillmitra/

## 🌟 Features

### ✅ Implemented Features

#### **Authentication**
- **Protected Admin Dashboard** - `admin.html` is accessible only after admin login
- **Separate Admin Credentials** - Public visitors cannot access dashboard controls without signing in
- **Session Login** - Admin authentication remains active for the current browser tab/session
- **Logout Control** - Admins can sign out from the dashboard header

#### **Core Functionality**
- **Local Storage Integration** - Complete CRUD operations for users, workers, jobs, and reviews
- **Advanced Filtering System** - Multi-criteria filters by location, rating, skills, experience, and price range
- **Real-time Search** - Fuzzy search with autocomplete and search suggestions
- **Dark Mode Toggle** - Professional dark/light mode with persistent user preference

#### **User Experience**
- **Toast Notifications** - Real-time notifications for user actions (success, error, info, warning)
- **Rating & Review System** - Star ratings and comments for workers
- **Real-time Chat System** - Direct messaging between clients and workers with message history
- **Enhanced Contact System** - Multiple contact options (call, copy, chat)

#### **Admin Dashboard**

#### **Protected Admin Access**
- Separate login screen on `admin.html`
- Dashboard content and controls are hidden until successful authentication
- Logout clears the current admin session
- **Comprehensive Admin Panel** - User management, worker management, job management
- **Analytics Dashboard** - Charts and statistics for registrations, popular skills, location data
- **Data Visualization** - Interactive charts using Chart.js
- **Responsive Admin UI** - Mobile-friendly admin interface

#### **Progressive Web App (PWA)**
- **Service Worker** - Offline functionality and caching strategies
- **App Installation** - Installable on mobile devices and desktop
- **Offline Support** - Works offline with cached data
- **Push Notifications** - Background notifications support
- **Background Sync** - Sync offline actions when back online

#### **Advanced Features**
- **Search History** - Persistent search history with quick access
- **Fuzzy Search Algorithm** - Intelligent search with typo tolerance
- **Responsive Design** - Optimized for all screen sizes
- **Accessibility** - Focus styles and proper contrast ratios
- **Performance Optimizations** - Lazy loading and efficient rendering

### 🚧 Pending Features

#### **React Conversion**
- Convert to modern React application with components and hooks
- State management with Context API or Redux
- Component-based architecture

#### **Authentication System**
- JWT token-based authentication
- Protected routes and role-based access
- User registration and login system

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Modern CSS with CSS Grid, Flexbox, and CSS Variables
- **Charts**: Chart.js for data visualization
- **Icons**: Font Awesome 6.0
- **PWA**: Service Workers, Web App Manifest
- **Storage**: LocalStorage for data persistence
- **Responsive**: Mobile-first design approach

## 📁 Project Structure

```
SkillMitra/
├── index.html              # Main application page
├── admin.html              # Admin dashboard
├── style.css               # Main stylesheet
├── admin.css               # Admin-specific styles
├── script.js               # Main application logic
├── admin.js                # Admin dashboard logic
├── sw.js                   # Service worker
├── manifest.json           # PWA manifest
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- Local web server (for PWA features)

### Installation

1. **Clone or download the project files**
2. **Serve the files using a local web server**:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open your browser and navigate to**:
   ```
   http://localhost:8000
   ```

### Admin Login

Open `http://localhost:8000/admin.html` and sign in with:

| Field | Credential |
|---|---|
| Username | `admin` |
| Password | `SkillMitra@2026` |

Use the **sign-out** button in the admin header to end the session. The login session is stored in `sessionStorage` and ends when the browser tab/session is closed.

> Security note: This project is a static frontend demo. The credentials are validated in browser JavaScript and are not suitable as production security. For production use, replace this with server-side authentication, securely hashed passwords, HTTPS, and protected API routes.

### PWA Installation

1. **On Desktop**: Look for the install button in the browser address bar
2. **On Mobile**: Use "Add to Home Screen" option in browser menu
3. **Installation will create a native-like app experience**

## 📱 Features Overview

### Main Application (`index.html`)

#### **Worker Discovery**
- Browse skilled workers by category
- Advanced filtering options
- Real-time search with suggestions
- Detailed worker profiles with ratings

#### **Contact & Communication**
- Multiple contact methods (phone, chat)
- Real-time messaging system
- Review and rating system
- Availability status

#### **User Registration**
- Join as client or worker
- Skill-based registration for workers
- Form validation and feedback

### Admin Dashboard (`admin.html`)

#### **Dashboard Overview**
- Key statistics and metrics
- Recent activity feed
- Interactive charts and graphs
- System health indicators

#### **Data Management**
- User management (view, edit, delete)
- Worker management with skill tracking
- Job posting management
- Review moderation

#### **Analytics**
- User registration trends
- Popular skills analysis
- Location-based insights
- Revenue tracking (simulated)

## 🎨 Design Features

### **Modern UI/UX**
- Gradient backgrounds and glass morphism effects
- Smooth animations and transitions
- Card-based layout with hover effects
- Professional color scheme

### **Dark Mode Support**
- Toggle between light and dark themes
- Persistent theme preference
- Smooth theme transitions
- Consistent styling across all components

### **Responsive Design**
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface
- Optimized for all screen sizes

## 🔧 Configuration

### **Local Storage Keys**
- `skillmitra_workers` - Worker data
- `skillmitra_users` - User registrations
- `skillmitra_jobs` - Job postings
- `skillmitra_reviews` - Reviews and ratings
- `skillmitra_messages` - Chat messages
- `skillmitra_dark_mode` - Theme preference
- `searchHistory` - Search history

### **Service Worker Configuration**
- Static file caching
- Dynamic content caching
- Offline fallbacks
- Background sync

## 📊 Data Structure

### **Worker Object**
```javascript
{
  id: number,
  name: string,
  skills: string[],
  location: string,
  rating: number,
  experience: string,
  phone: string,
  priceRange: { min: number, max: number },
  description: string,
  availability: string,
  createdAt: string
}
```

### **User Object**
```javascript
{
  id: number,
  name: string,
  email: string,
  phone: string,
  userType: 'client' | 'worker',
  skills: string[],
  createdAt: string,
  isActive: boolean
}
```

## 🔒 Security Considerations

- Input validation and sanitization
- XSS prevention
- Secure data handling
- Local storage encryption (recommended for production)

## 🚀 Performance Features

- **Lazy Loading**: Components load as needed
- **Caching Strategy**: Efficient cache management
- **Optimized Images**: Responsive image handling
- **Minimal Dependencies**: Lightweight implementation
- **Code Splitting**: Modular JavaScript architecture

## 📱 PWA Features

### **Installation**
- Add to home screen
- Standalone app experience
- Custom app icons and splash screens

### **Offline Functionality**
- Cached static resources
- Offline data access
- Background sync when online
- Offline indicators

### **Performance**
- Fast loading times
- Reduced data usage
- Background updates
- Push notifications support

## 🧪 Testing

### **Browser Compatibility**
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### **Mobile Support**
- iOS Safari 13+
- Android Chrome 80+
- Responsive design tested on various devices

## 🔮 Future Enhancements

### **Planned Features**
1. **React Migration**: Convert to React with modern hooks
2. **Authentication**: JWT-based user authentication
3. **Real-time Updates**: WebSocket integration
4. **Payment Integration**: Online payment processing
5. **Geolocation**: Location-based worker discovery
6. **Multi-language**: Internationalization support
7. **Advanced Analytics**: Machine learning insights
8. **API Integration**: Backend service integration

### **Technical Improvements**
- TypeScript migration
- Unit and integration testing
- CI/CD pipeline
- Performance monitoring
- Error tracking and logging

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support and questions, please contact the development team.

---

**SkillMitra** - Connecting Rural Skills with Local Opportunities 🌟
