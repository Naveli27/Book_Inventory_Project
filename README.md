# 📚 Bibliotheca - Book Inventory Management System

A sophisticated React-based web application for managing book inventories with full CRUD operations, responsive design, and elegant UI.

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)
![Lucide Icons](https://img.shields.io/badge/Icons-Lucide-000000)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Functionality
- **📖 Full CRUD Operations**: Create, Read, Update, and Delete books from your inventory
- **🔍 Real-time Search**: Instantly filter books by title, author, or genre
- **📱 Responsive Design**: Seamlessly adapts to all screen sizes and devices
- **🎨 Beautiful UI**: Editorial-inspired design with sophisticated typography and color scheme
- **✅ Form Validation**: Comprehensive validation for all input fields
- **📊 Data Tables**: Clean, scrollable table view with sortable columns
- **📄 Detailed View**: Click any book to see full details including overview, publisher, ISBN, and more

### Technical Features
- **API Integration Ready**: Built with mock API that can be easily replaced with real endpoints
- **Component-Based Architecture**: Clean, maintainable React code structure
- **State Management**: Efficient state handling with React hooks
- **Interactive Elements**: Hover effects, smooth animations, and intuitive user interactions
- **Data Persistence**: Ready for backend integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd book-inventory-management
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Required Dependencies**
```bash
npm install react react-dom lucide-react
# or
yarn add react react-dom lucide-react
```

### Development

**For Create React App:**
```bash
npm start
# or
yarn start
```

**For Vite:**
```bash
npm run dev
# or
yarn dev
```

The application will open at `http://localhost:3000` (CRA) or `http://localhost:5173` (Vite)

## 📦 Project Setup with Create React App

### Step 1: Create React App
```bash
npx create-react-app book-inventory-management
cd book-inventory-management
```

### Step 2: Install Dependencies
```bash
npm install lucide-react
```

### Step 3: Replace App.js
Replace the contents of `src/App.js` with the code from `book-inventory.jsx`

### Step 4: Update App.css (Optional)
You can clear `src/App.css` as all styling is inline in the component

### Step 5: Run the Application
```bash
npm start
```

## 📦 Alternative Setup with Vite (Recommended)

### Step 1: Create Vite Project
```bash
npm create vite@latest book-inventory-management -- --template react
cd book-inventory-management
```

### Step 2: Install Dependencies
```bash
npm install
npm install lucide-react
```

### Step 3: Replace App.jsx
Replace the contents of `src/App.jsx` with the code from `book-inventory.jsx`

### Step 4: Run the Application
```bash
npm run dev
```

## 🌐 Deployment

### Deploying to Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

**Or deploy via GitHub:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

### Deploying to Netlify

1. **Build the project**
```bash
npm run build
```

2. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

3. **Deploy**
```bash
netlify deploy --prod
```

**Or deploy via GitHub:**
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `build` (for CRA) or `dist` (for Vite)
7. Click "Deploy"

## 🔧 Configuration

### API Integration

The application currently uses a mock API. To integrate with a real backend:

1. **Locate the BookAPI object** in `book-inventory.jsx`
2. **Replace the mock functions** with actual API calls:

```javascript
const BookAPI = {
  async fetchBooks() {
    const response = await fetch('https://your-api.com/books');
    return response.json();
  },

  async createBook(book) {
    const response = await fetch('https://your-api.com/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    return response.json();
  },

  async updateBook(id, book) {
    const response = await fetch(`https://your-api.com/books/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    return response.json();
  },

  async deleteBook(id) {
    const response = await fetch(`https://your-api.com/books/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }
};
```

## 📋 Validation Rules

The application includes comprehensive form validation:

- **Title**: Required, must be non-empty string
- **Author**: Required, must be non-empty string
- **Published Date**: Required, valid date format
- **Publisher**: Required, must be non-empty string
- **ISBN**: Required, numbers and hyphens only (e.g., 978-0-123456-78-9)
- **Pages**: Required, positive integer only
- **Genre**: Required, must be non-empty string
- **Overview**: Required, minimum 50 characters

## 🎨 Design System

### Color Palette
- **Primary Brown**: `#8b4513` - Main brand color
- **Secondary Brown**: `#654321` - Text and accents
- **Light Cream**: `#fdfbf7` - Background
- **Accent Gold**: `#d4a574` - Genre badges
- **Error Red**: `#e74c3c` - Validation errors
- **Info Blue**: `#4a90e2` - Edit actions

### Typography
- **Display Font**: Playfair Display (serif) - Headings and titles
- **Body Font**: Spectral (serif) - Body text and forms
- **Monospace**: System monospace - ISBN numbers

## 📱 Responsive Breakpoints

The application is fully responsive and tested on:
- 📱 Mobile: 320px - 767px
- 📱 Tablet: 768px - 1023px
- 💻 Desktop: 1024px+

## 🧪 Testing

### Manual Testing Checklist
- [ ] Create a new book with valid data
- [ ] Create a book with invalid data (test validation)
- [ ] Edit existing book
- [ ] Delete a book
- [ ] Search for books by title, author, genre
- [ ] Click on book to view details
- [ ] Test responsive design on different screen sizes
- [ ] Test all form validations

## 📁 Project Structure

```
book-inventory-management/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx (or book-inventory.jsx)
│   ├── index.js
│   └── index.css
├── package.json
├── README.md
└── .gitignore
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] User authentication and authorization
- [ ] Book cover image upload
- [ ] Advanced filtering (by date range, page count, etc.)
- [ ] Export to CSV/PDF
- [ ] Print functionality
- [ ] Book categories and tags
- [ ] Reading progress tracker
- [ ] Book recommendations
- [ ] Multi-language support
- [ ] Dark mode toggle

## 🐛 Known Issues

None currently. Please report any issues in the GitHub Issues section.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Icons by [Lucide Icons](https://lucide.dev/)
- Font pairing inspiration from Google Fonts
- Design inspired by editorial and library management systems

## 📞 Support

For questions or support, please:
1. Check the documentation above
2. Open an issue on GitHub
3. Contact via email

---

**Built with ❤️ using React**

*Last Updated: January 2026*
