# 📋 PROJECT STRUCTURE OVERVIEW

## Complete Folder Structure

```
frontend/
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   ├── layout/             # Layout components
│   │   │   ├── Navbar.jsx      # Navigation bar with routing
│   │   │   ├── Footer.jsx      # Footer component
│   │   │   └── index.js        # Layout exports
│   │   └── ui/                 # Reusable UI components
│   │       ├── Button.jsx      # Animated button with variants
│   │       ├── Card.jsx        # Card component with hover effects
│   │       ├── Modal.jsx       # Modal with animations
│   │       ├── Input.jsx       # Form input with validation
│   │       ├── Chart.jsx       # Chart wrapper (Recharts)
│   │       └── index.js        # UI components exports
│   │
│   ├── pages/                  # Page components
│   │   ├── Home.jsx           # Landing page with hero section
│   │   ├── Dashboard.jsx      # Statistics and charts
│   │   ├── Diagnose.jsx       # AI image diagnosis
│   │   ├── QRScanner.jsx      # QR code scanner
│   │   ├── Weather.jsx        # Weather info & recommendations
│   │   ├── NotFound.jsx       # 404 page
│   │   ├── Login.jsx          # Login page
│   │   ├── SignUp.jsx         # Sign up page
│   │   └── index.js           # Pages exports
│   │
│   ├── services/              # API service layer
│   │   └── api.js            # Axios instance & API functions
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useFetch.js       # Data fetching hook
│   │   ├── useLocalStorage.js # Local storage hook
│   │   └── index.js          # Hooks exports
│   │
│   ├── utils/                 # Utility functions
│   │   └── helpers.js        # Helper functions
│   │
│   ├── config/                # Configuration
│   │   └── api.js            # API endpoints config
│   │
│   ├── App.jsx               # Main app with router
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind imports
│
├── .env.example              # Environment variables template
├── .eslintrc.cjs            # ESLint configuration
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
└── README.md                # Documentation
```

## 🎯 Key Components Description

### Layout Components

**Navbar.jsx**
- Responsive navigation with mobile menu
- Active route highlighting
- Smooth animations with Framer Motion
- Links to all main pages

**Footer.jsx**
- Brand information
- Quick links
- Social media icons
- Responsive grid layout

### UI Components (Reusable)

**Button.jsx**
- Variants: primary, secondary, outline, danger, ghost
- Sizes: sm, md, lg
- Loading state with spinner
- Framer Motion animations

**Card.jsx**
- Optional title, subtitle, icon
- Hover effects
- Entrance animations
- Flexible content area

**Modal.jsx**
- Backdrop with blur effect
- Smooth enter/exit animations
- Customizable sizes: sm, md, lg, xl
- Auto-scroll lock

**Input.jsx**
- Label support
- Error state styling
- Icon support
- Accessible with forwardRef

**Chart.jsx**
- Multiple types: line, area, bar
- Built with Recharts
- Customizable colors and heights
- Responsive container

### Pages

**Home.jsx**
- Hero section with gradient background
- Features showcase with cards
- Call-to-action section
- Animated SVG wave divider

**Dashboard.jsx**
- Statistics cards with icons
- Multiple chart types
- Recent activity timeline
- Real-time data updates

**Diagnose.jsx**
- Image upload with preview
- AI analysis with loading state
- Result modal with detailed info
- Disease severity indicators

**QRScanner.jsx**
- Camera-based QR scanning
- Plant information display
- Error handling
- Scan history

**Weather.jsx**
- Current weather card
- 7-day forecast charts
- Agricultural recommendations
- Weather-based crop advice

## 🔌 API Service Layer

**api.js** provides:
- Axios instance with interceptors
- Token-based authentication
- Error handling
- API functions:
  - `uploadImageForDiagnosis(imageFile)`
  - `fetchPlantInfo(qrCode)`
  - `fetchWeatherData()`
  - `fetchDashboardStats()`
  - `getPlantHealthHistory(plantId)`

## 🎣 Custom Hooks

**useFetch**
```jsx
const { data, loading, error, refetch } = useFetch(apiFunction, [dependencies]);
```

**useLocalStorage**
```jsx
const [value, setValue] = useLocalStorage('key', initialValue);
```

## 🎨 Styling

- **TailwindCSS**: Utility-first CSS framework
- **Custom theme**: Primary (green), Secondary (purple)
- **Animations**: Custom keyframes in tailwind.config.js
- **Responsive**: Mobile-first breakpoints

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create .env file:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 📦 Dependencies

### Core
- react: ^19.2.0
- react-dom: ^19.2.0
- react-router-dom: ^6.x

### UI & Styling
- tailwindcss: Latest
- framer-motion: Latest
- lucide-react: Latest (icons)

### Features
- axios: Latest (HTTP client)
- recharts: Latest (charts)
- html5-qrcode: Latest (QR scanning)

### Dev Tools
- vite: ^7.2.4
- eslint: ^9.39.1
- postcss: Latest
- autoprefixer: Latest

## 🔐 Environment Variables

```env
VITE_API_BASE_URL=http://localhost:5000
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎭 Animation Examples

**Page Entrance:**
```jsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}
```

**Hover Effect:**
```jsx
whileHover={{ y: -5, scale: 1.02 }}
```

**Stagger Children:**
```jsx
transition={{ duration: 0.5, delay: index * 0.1 }}
```

## 🎯 Best Practices Implemented

✅ Functional components with hooks only
✅ PropTypes for type checking
✅ Code organization and modularity
✅ Reusable components
✅ Custom hooks for common logic
✅ API service layer abstraction
✅ Error handling
✅ Loading states
✅ Responsive design
✅ Accessibility considerations
✅ Clean code structure
✅ Performance optimizations

## 🔧 Customization

### Adding a New Page

1. Create component in `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`
3. Add nav link in `src/components/layout/Navbar.jsx`
4. Export from `src/pages/index.js`

### Adding a New API Function

1. Add function to `src/services/api.js`
2. Use in component with `useFetch` hook
3. Handle loading/error states

### Modifying Theme

Edit `tailwind.config.js`:
- Colors: `theme.extend.colors`
- Animations: `theme.extend.animation`
- Fonts: `theme.extend.fontFamily`

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [React Router](https://reactrouter.com)
