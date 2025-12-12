# 📚 Ikra Digital Library - Complete Project

A full-featured digital library web application built with HTML5, CSS3, and vanilla JavaScript.

## 🎯 Project Structure

```
IkraLibraryComplete/
├── index.html                 # Homepage
├── login.html                 # Login page
├── signup.html                # Sign up page
├── dashboard.html             # Main dashboard
├── category.html              # Category books page
├── about.html                 # About page
├── services.html              # Services page
├── contact.html               # Contact page
├── server.js                  # Node.js server
│
├── css/
│   ├── homepage.css          # Homepage styling
│   ├── login.css             # Login page styling
│   ├── signup.css            # Sign up styling
│   ├── dashboard.css         # Dashboard styling
│   ├── pages.css             # General pages styling
│   └── category.css          # Category pages styling
│
├── js/
│   ├── language.js           # Language toggle functionality
│   ├── login-validation.js   # Login form validation
│   ├── signup-validation.js  # Sign up form validation
│   ├── dashboard.js          # Dashboard functionality
│   ├── category.js           # Category page with sample data
│   └── contact.js            # Contact form handling
│
└── images/                    # Image assets folder
```

## ✨ Features

### 🔐 Authentication
- **Login Page** - User authentication with email/phone and password
- **Sign Up Page** - New user registration with comprehensive validation
- **Data Persistence** - User data stored in localStorage

### 📚 Library Features
- **Homepage** - Beautiful landing page with language toggle (Bengali/English)
- **Dashboard** - Main interface showing 4 book categories
- **Categories**:
  - 📖 Bangla Literature
  - 🕌 Islamic Corner
  - 🌍 English Literature
  - 👶 Kids Zone
- **Category Pages** - Browse books with ratings and descriptions
- **About & Services** - Information pages
- **Contact Us** - Contact form with validation

### 🎨 Design Features
- Responsive design (mobile, tablet, desktop)
- Modern gradient backgrounds
- Smooth animations and hover effects
- Professional color scheme (Brown #b43300, White, Gray)
- Accessible UI with proper contrast
- Clean typography and spacing

### ⚡ Functionality
- ✅ Form validation (client-side)
- ✅ Language toggle (Bengali/English)
- ✅ Session management
- ✅ User logout
- ✅ Data persistence using localStorage
- ✅ Sample books data for categories
- ✅ Contact form handling

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your system
- A modern web browser

### Installation

1. **Navigate to project directory**:
   ```bash
   cd c:\IkraLibraryComplete
   ```

2. **Start the server**:
   ```bash
   node server.js
   ```

3. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📋 How to Use

### User Flow

1. **Homepage** → Click "Get Started"
2. **Login** → Enter credentials or create new account
3. **Sign Up** → Fill form and create account
4. **Dashboard** → Browse book categories
5. **Categories** → View and read books
6. **Navigation** → Use header links to access About, Services, Contact

### Login Credentials (Demo)

For testing, you can enter any:
- **Email**: any valid email format (e.g., test@example.com)
- **Password**: at least 6 characters
- **Or Phone**: 10-14 digit phone number

### Sign Up Requirements

- **First Name**: Letters only
- **Last Name**: Letters only
- **Email**: Valid email format
- **Phone**: 10-11 digits
- **Password**: Min 8 chars, 1 uppercase, 1 lowercase, 1 number
- **Gender**: Required

## 🎨 Customization

### Colors
Main colors defined in CSS:
- Primary: `#b43300` (Brown/Orange)
- Secondary: `#ff7700` (Orange)
- Dark: `#8b2600` (Dark Brown)

### Sample Books
Edit `js/category.js` to add/modify book data:
```javascript
const booksData = {
    bangla: [ /* books */ ],
    islamic: [ /* books */ ],
    english: [ /* books */ ],
    kids: [ /* books */ ]
};
```

### Language Translations
Edit `js/language.js` to add more languages:
```javascript
const translations = {
    bn: { /* Bengali */ },
    en: { /* English */ }
};
```

## 📱 Responsive Design

- ✅ Mobile phones (320px+)
- ✅ Tablets (768px+)
- ✅ Desktops (1024px+)

## 🔒 Security Notes

**Important**: This is a demo application with client-side validation only.

For production:
- Use HTTPS
- Implement server-side validation
- Use secure authentication (JWT, OAuth)
- Store passwords using bcrypt
- Implement CSRF protection
- Use environment variables for secrets

## 📝 File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Landing page with hero section |
| `login.html` | User login form |
| `signup.html` | New user registration |
| `dashboard.html` | Main app interface |
| `category.html` | Browse books by category |
| `*.css` | Styling for each page |
| `server.js` | Local development server |

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Responsive design, flexbox, grid
- **Vanilla JavaScript** - No framework, pure JS
- **localStorage API** - Client-side data storage
- **Node.js** - Development server

## 📖 Features Documentation

### Language Toggle
- Click BN/EN radio buttons to switch language
- Selected language saved in localStorage
- Currently supports: Bengali (BN) and English (EN)

### Form Validation
- **Login**: Email/phone format, password length
- **Sign Up**: Name format, email, phone, strong password, gender
- **Contact**: All fields required, email validation

### User Sessions
- User login state stored in localStorage
- Automatic redirect to login if not authenticated
- Personalized greeting on dashboard
- Logout clears session

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
netstat -ano | findstr :3000  # Find process
taskkill /PID <PID> /F         # Kill process
```

### CORS Issues
The project uses relative URLs, so no CORS issues expected.

### Images Not Loading
Ensure `images/` folder exists with the required image files.

## 📄 License

This is a demo project created for educational purposes.

## 👨‍💻 Author

Ikra Digital Library Demo Project

## 🤝 Support

For issues or questions, refer to the code comments or check the HTML structure.

---

**Happy Reading! 📚**
