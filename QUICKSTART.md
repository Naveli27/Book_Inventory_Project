# ⚡ Quick Start Guide

Get your Book Inventory Management System running in 5 minutes!

## 🎯 Prerequisites

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- A code editor (VS Code recommended)

Check your installations:
```bash
node --version
npm --version
git --version
```

---

## 🚀 Setup (Choose One Method)

### Method 1: Clone & Run (If using Git repository)

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd book-inventory-management

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Navigate to http://localhost:3000
```

### Method 2: Start from Scratch

```bash
# 1. Create new project with Vite
npm create vite@latest book-inventory-management -- --template react

# 2. Navigate to project
cd book-inventory-management

# 3. Install dependencies
npm install

# 4. Install Lucide icons
npm install lucide-react

# 5. Replace src/App.jsx with the provided code

# 6. Start development server
npm run dev
```

---

## ✅ Verify Installation

Once the dev server starts, you should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**Open your browser** to `http://localhost:3000`

You should see:
- ✅ Brown header with "Bibliotheca" title
- ✅ Search bar and "Add Book" button
- ✅ Table with 5 sample books
- ✅ No console errors

---

## 🧪 Test the Features

### Test 1: View Books ✓
- See the 5 sample books in the table
- Each book should show: Title, Author, Genre, Publisher, Pages

### Test 2: View Book Details ✓
1. Click on any book row
2. Modal should open showing full details
3. Click X button to close

### Test 3: Search Books ✓
1. Type "atomic" in search bar
2. Should filter to show "Atomic Habits"
3. Clear search to see all books again

### Test 4: Add New Book ✓
1. Click "Add Book" button
2. Fill in all fields:
   - Title: "Test Book"
   - Author: "Test Author"
   - Published Date: Select any date
   - Genre: "Fiction"
   - Publisher: "Test Publisher"
   - ISBN: "978-1-234567-89-0"
   - Pages: 250
   - Overview: "This is a test book with a long enough overview to meet the 50 character minimum requirement."
3. Click "Add Book"
4. New book should appear in the table

### Test 5: Edit Book ✓
1. Click edit icon (pencil) on any book
2. Change the title
3. Click "Save Changes"
4. Changes should be reflected in table

### Test 6: Delete Book ✓
1. Click delete icon (trash) on the test book you added
2. Confirm deletion
3. Book should be removed from table

### Test 7: Form Validation ✓
1. Click "Add Book"
2. Leave fields empty and try to submit
3. Should see error messages
4. Fill in invalid data:
   - ISBN with letters: "ABC-123"
   - Pages with negative number: -5
   - Overview too short: "Short text"
5. Should see specific error messages

### Test 8: Responsive Design ✓
1. Resize browser window
2. Test at different widths:
   - Mobile: < 768px
   - Tablet: 768px - 1023px
   - Desktop: > 1024px
3. All elements should remain usable

---

## 🎨 Customization Quick Guide

### Change Color Scheme

Find and replace these color values in `src/App.jsx`:

```javascript
// Primary Brown
'#8b4513' → Your color

// Dark Brown
'#654321' → Your color

// Background Cream
'#fdfbf7' → Your color
```

### Change App Title

Find this line:
```javascript
<h1>Bibliotheca</h1>
```
Change to:
```javascript
<h1>Your Title</h1>
```

### Modify Sample Data

Find the `fetchBooks()` function and edit the sample books array.

---

## 🔧 Common Issues & Fixes

### Issue: Port 3000 already in use

**Solution**:
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- --port 3001
```

### Issue: Module not found errors

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Blank page in browser

**Solution**:
1. Check browser console for errors (F12)
2. Verify `src/App.jsx` exists
3. Check `src/main.jsx` imports correct file
4. Clear browser cache and reload

### Issue: Styles not loading

**Solution**:
1. Verify Google Fonts link in `index.html`
2. Check inline styles in components
3. Hard refresh browser (Ctrl+Shift+R)

---

## 📁 Project Structure

```
book-inventory-management/
├── node_modules/          # Dependencies (auto-generated)
├── public/               # Static assets
├── src/
│   ├── App.jsx          # Main component (your code goes here)
│   └── main.jsx         # Entry point
├── index.html           # HTML template
├── package.json         # Project config
├── vite.config.js       # Vite config
├── .gitignore          # Git ignore rules
├── README.md           # Project documentation
├── DEPLOYMENT.md       # Deployment guide
└── FEATURES.md         # Feature documentation
```

---

## 🚢 Ready to Deploy?

Once everything works locally:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Test the build locally**:
   ```bash
   npm run preview
   ```

3. **Deploy to Vercel or Netlify**:
   - See `DEPLOYMENT.md` for detailed instructions
   - Takes 2-5 minutes total

---

## 📚 Next Steps

Now that your app is running:

1. **Explore the code** in `src/App.jsx`
2. **Read the docs**:
   - `README.md` - Full documentation
   - `FEATURES.md` - Feature details
   - `DEPLOYMENT.md` - Deploy instructions
3. **Customize** the design to your liking
4. **Add features** from the roadmap
5. **Deploy** to production
6. **Share** your live link!

---

## 🆘 Need Help?

- **Documentation**: Check README.md and FEATURES.md
- **Code Issues**: Review inline comments in App.jsx
- **Deployment**: See DEPLOYMENT.md
- **React Help**: Visit [react.dev](https://react.dev)
- **Vite Help**: Visit [vitejs.dev](https://vitejs.dev)

---

## 🎉 Success Checklist

- [ ] App runs locally
- [ ] All sample books display
- [ ] Can create new book
- [ ] Can edit existing book
- [ ] Can delete book
- [ ] Search works correctly
- [ ] Book details modal works
- [ ] Form validation works
- [ ] No console errors
- [ ] Responsive on mobile

**All checked?** You're ready to customize and deploy! 🚀

---

**Time to completion**: ~5 minutes  
**Difficulty**: Beginner-friendly  
**Last updated**: January 2026
