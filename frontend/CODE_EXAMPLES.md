# 💻 CODE EXAMPLES & PATTERNS

## Table of Contents
1. [Component Examples](#component-examples)
2. [Hook Usage](#hook-usage)
3. [API Integration](#api-integration)
4. [Styling Patterns](#styling-patterns)
5. [Animation Examples](#animation-examples)

---

## Component Examples

### 1. Simple Functional Component with Hooks

```jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, Button } from '../components/ui';

function PlantStatus() {
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlantData();
  }, []);

  const fetchPlantData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/plants/1');
      const data = await response.json();
      setPlant(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card title={plant.name}>
        <p>Status: {plant.status}</p>
        <Button onClick={fetchPlantData}>
          Refresh
        </Button>
      </Card>
    </motion.div>
  );
}

export default PlantStatus;
```

### 2. Form with Validation

```jsx
import { useState } from 'react';
import { Input, Button } from '../components/ui';

function PlantForm() {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    location: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.type) newErrors.type = 'Type is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit form
    try {
      const response = await fetch('/api/plants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('Plant added!');
        setFormData({ name: '', type: '', location: '' });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error for this field
    setErrors({ ...errors, [e.target.name]: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Plant Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Enter plant name"
      />
      
      <Input
        label="Plant Type"
        name="type"
        value={formData.type}
        onChange={handleChange}
        error={errors.type}
        placeholder="e.g., Tomato, Potato"
      />
      
      <Input
        label="Location"
        name="location"
        value={formData.location}
        onChange={handleChange}
        placeholder="Greenhouse A"
      />
      
      <Button type="submit" variant="primary" size="lg">
        Add Plant
      </Button>
    </form>
  );
}

export default PlantForm;
```

### 3. List with Loading and Empty States

```jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui';
import { Leaf } from 'lucide-react';

function PlantList() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlants();
  }, []);

  const loadPlants = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/plants');
      const data = await response.json();
      setPlants(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    );
  }

  // Empty state
  if (plants.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <Leaf className="mx-auto text-gray-400 mb-4" size={64} />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No plants yet
          </h3>
          <p className="text-gray-500">
            Add your first plant to get started
          </p>
        </div>
      </Card>
    );
  }

  // List with animation
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {plants.map((plant, index) => (
          <motion.div
            key={plant.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card title={plant.name} subtitle={plant.type}>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  Location: {plant.location}
                </p>
                <span className={`
                  inline-block px-3 py-1 rounded-full text-sm
                  ${plant.status === 'healthy' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-orange-100 text-orange-700'
                  }
                `}>
                  {plant.status}
                </span>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default PlantList;
```

---

## Hook Usage

### 1. Using useFetch Hook

```jsx
import { useFetch } from '../hooks';
import { fetchWeatherData } from '../services/api';

function WeatherWidget() {
  const { data, loading, error, refetch } = useFetch(fetchWeatherData);

  if (loading) return <div>Loading weather...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Temperature: {data.temperature}°C</h2>
      <p>Condition: {data.condition}</p>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

### 2. Using useLocalStorage Hook

```jsx
import { useLocalStorage } from '../hooks';

function UserPreferences() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [language, setLanguage] = useLocalStorage('language', 'fr');

  return (
    <div>
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>

      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </div>
  );
}
```

### 3. Custom Hook Example

```jsx
import { useState, useEffect } from 'react';

// Custom hook for debounced search
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Usage in component
function SearchPlants() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (debouncedSearch) {
      // API call with debounced value
      searchAPI(debouncedSearch).then(setResults);
    }
  }, [debouncedSearch]);

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search plants..."
    />
  );
}
```

---

## API Integration

### 1. Uploading Files (Image Diagnosis)

```jsx
import { useState } from 'react';
import { uploadImageForDiagnosis } from '../services/api';
import { Button } from '../components/ui';

function ImageUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    try {
      const diagnosis = await uploadImageForDiagnosis(file);
      setResult(diagnosis);
      alert(`Disease: ${diagnosis.disease} (${diagnosis.confidence}%)`);
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <Button onClick={handleUpload} loading={loading} disabled={!file}>
        Analyze Image
      </Button>
      
      {result && (
        <div className="mt-4">
          <h3>Result:</h3>
          <p>Disease: {result.disease}</p>
          <p>Confidence: {result.confidence}%</p>
        </div>
      )}
    </div>
  );
}
```

### 2. Fetching with Authentication

```jsx
import { useEffect, useState } from 'react';
import apiClient from '../services/api';

function ProtectedData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchProtectedData();
  }, []);

  const fetchProtectedData = async () => {
    try {
      // Token is automatically added by interceptor
      const response = await apiClient.get('/api/protected/data');
      setData(response);
    } catch (error) {
      if (error.message.includes('401')) {
        // Redirect to login
        window.location.href = '/login';
      }
    }
  };

  return <div>{data ? JSON.stringify(data) : 'Loading...'}</div>;
}
```

---

## Styling Patterns

### 1. TailwindCSS Classes

```jsx
// Container
<div className="container-custom">
  {/* max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 */}
</div>

// Responsive Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Content */}
</div>

// Flex Center
<div className="flex items-center justify-center min-h-screen">
  {/* Centered content */}
</div>

// Card Style
<div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
  {/* Card content */}
</div>

// Gradient Background
<div className="bg-gradient-to-br from-primary-500 to-primary-700">
  {/* Gradient content */}
</div>

// Button Styles
<button className="
  bg-primary-600 hover:bg-primary-700 
  text-white font-medium
  px-6 py-2 rounded-lg
  transition-colors duration-200
  focus:outline-none focus:ring-2 focus:ring-primary-500
">
  Click Me
</button>
```

### 2. Conditional Classes

```jsx
import { useState } from 'react';

function StatusBadge({ status }) {
  const getStatusClass = () => {
    switch(status) {
      case 'healthy':
        return 'bg-green-100 text-green-700';
      case 'warning':
        return 'bg-orange-100 text-orange-700';
      case 'danger':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <span className={`
      px-3 py-1 rounded-full text-sm font-medium
      ${getStatusClass()}
    `}>
      {status}
    </span>
  );
}

// Usage
<StatusBadge status="healthy" />
```

---

## Animation Examples

### 1. Page Entrance Animation

```jsx
import { motion } from 'framer-motion';

function AnimatedPage({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
```

### 2. Stagger Animation for Lists

```jsx
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

function AnimatedList({ items }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map((item) => (
        <motion.div key={item.id} variants={item}>
          {item.name}
        </motion.div>
      ))}
    </motion.div>
  );
}
```

### 3. Hover and Tap Animations

```jsx
import { motion } from 'framer-motion';

function InteractiveCard() {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="bg-white p-6 rounded-xl cursor-pointer"
    >
      Click or hover me!
    </motion.div>
  );
}
```

### 4. Loading Animation

```jsx
import { motion } from 'framer-motion';

function LoadingSpinner() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }}
      className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full"
    />
  );
}
```

### 5. Slide-in Animation

```jsx
import { motion } from 'framer-motion';

function SlideInPanel({ isOpen, onClose, children }) {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: isOpen ? 0 : '100%' }}
      transition={{ type: 'spring', damping: 20 }}
      className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50"
    >
      <button onClick={onClose}>Close</button>
      {children}
    </motion.div>
  );
}
```

---

## Advanced Patterns

### 1. Compound Component Pattern

```jsx
// Card component with subcomponents
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl shadow-md ${className}`}>
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ children }) {
  return (
    <div className="px-6 py-4 border-b border-gray-200">
      {children}
    </div>
  );
};

Card.Body = function CardBody({ children }) {
  return <div className="px-6 py-4">{children}</div>;
};

Card.Footer = function CardFooter({ children }) {
  return (
    <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
      {children}
    </div>
  );
};

// Usage
<Card>
  <Card.Header>
    <h3>Plant Details</h3>
  </Card.Header>
  <Card.Body>
    <p>Plant information here...</p>
  </Card.Body>
  <Card.Footer>
    <Button>Save</Button>
  </Card.Footer>
</Card>
```

### 2. Context for Global State

```jsx
import { createContext, useContext, useState } from 'react';

// Create context
const AuthContext = createContext();

// Provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('token', userData.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth
export function useAuth() {
  return useContext(AuthContext);
}

// Usage in component
function ProfileButton() {
  const { user, logout } = useAuth();

  return user ? (
    <div>
      <span>{user.name}</span>
      <button onClick={logout}>Logout</button>
    </div>
  ) : (
    <Link to="/login">Login</Link>
  );
}
```

---

## 🎉 You're Ready!

These examples cover the most common patterns you'll use in your agriculture AI app. Mix and match them to build powerful features!
