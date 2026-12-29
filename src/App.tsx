import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Edit3,
  Lock,
  Unlock,
  Settings,
  Download,
  Upload,
  Check,
  AlertCircle,
  MessageCircle,
  CreditCard,
  Banknote,
  Copy,
  RotateCcw,
  Image as ImageIcon,
  ChevronDown,
  Package,
  ExternalLink,
  ArrowRight,
  LogOut,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Eye,
  EyeOff,
  MapPin,
  Mail,
  KeyRound,
  Layers,
} from 'lucide-react';

// ==========================================
// CONFIGURATION & DEFAULTS
// ==========================================
const DEFAULT_ADMIN_PASSCODE = '1234';

const STORAGE_KEYS = {
  PRODUCTS: 'store_products_v2',
  CART: 'store_cart_v2',
  SETTINGS: 'store_settings_v2',
  PASSCODE: 'store_admin_passcode_v2',
};

const DEFAULT_STORE_SETTINGS = {
  name: 'Atlas & Loom',
  tagline: 'Handcrafted Goods & Small-Batch Living',
  description:
    'Discover thoughtfully made ceramics, handwoven textiles, brassware, and natural goods crafted by independent artisans. Every piece is available in limited quantities with fast local delivery and easy WhatsApp ordering.',
  currency: 'MAD',
  whatsapp: '212600000000',
  contactEmail: 'hello@atlasandloom.example',
  location: 'Meknes, Morocco',
};

const CURRENCY_OPTIONS = ['MAD', 'USD', 'EUR', 'GBP', 'CUSTOM'];

// ==========================================
// INLINE SVG PRODUCT ILLUSTRATIONS
// ==========================================
const svgToDataUrl = (svgString) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svgString.trim())}`;

const SAMPLE_PRODUCTS = [
  {
    id: 'prod-1',
    title: 'Hand-Thrown Terracotta Vase',
    price: 340,
    category: 'Ceramics',
    condition: 'New',
    status: 'In Stock',
    description:
      'Wheel-thrown earthenware vase sculpted from warm red clay with a matte mineral slip finish. Ideal as a sculptural centerpiece or for dried botanicals.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 1,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F5F1EC"/>
        <circle cx="300" cy="300" r="210" fill="#EBE3D8"/>
        <ellipse cx="300" cy="495" rx="95" ry="18" fill="#D6C9B9"/>
        <path d="M250 155 h100 l-10 55 c52 45 76 112 58 190 c-12 54 -48 86 -98 86 s-86 -32 -98 -86 c-18 -78 6 -145 58 -190 z" fill="#C46B4B" stroke="#7A3B24" stroke-width="6"/>
        <rect x="242" y="138" width="116" height="22" rx="6" fill="#9E4F33"/>
        <path d="M225 290 q75 34 150 0" fill="none" stroke="#F5E6DA" stroke-width="5" opacity="0.8"/>
        <path d="M210 345 q90 40 180 0" fill="none" stroke="#7A3B24" stroke-width="4" stroke-dasharray="10 8" opacity="0.6"/>
        <path d="M222 405 q78 32 156 0" fill="none" stroke="#F5E6DA" stroke-width="5" opacity="0.75"/>
      </svg>
    `),
  },
  {
    id: 'prod-2',
    title: 'Handwoven Berber Wool Cushion',
    price: 480,
    category: 'Textiles',
    condition: 'New',
    status: 'In Stock',
    description:
      'Loomed from undyed Middle Atlas sheep wool with classic charcoal diamond motifs. Softly textured with a hidden zipper and cotton backing. Fits a 50 × 50 cm insert.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F2EFE9"/>
        <circle cx="300" cy="310" r="200" fill="#E6E0D5"/>
        <ellipse cx="300" cy="485" rx="165" ry="20" fill="#D5CCC0"/>
        <rect x="135" y="145" width="330" height="320" rx="34" fill="#FAF8F4" stroke="#C9BFB1" stroke-width="5"/>
        <g stroke="#292524" stroke-width="7" fill="none" stroke-linejoin="round" opacity="0.88">
          <polygon points="300,180 390,265 300,350 210,265"/>
          <polygon points="300,260 390,345 300,430 210,345"/>
          <line x1="210" y1="265" x2="155" y2="215"/>
          <line x1="390" y1="265" x2="445" y2="215"/>
          <line x1="210" y1="345" x2="155" y2="395"/>
          <line x1="390" y1="345" x2="445" y2="395"/>
        </g>
        <g fill="#292524" opacity="0.8">
          <circle cx="135" cy="145" r="10"/><circle cx="465" cy="145" r="10"/>
          <circle cx="135" cy="465" r="10"/><circle cx="465" cy="465" r="10"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'prod-3',
    title: 'Hammered Brass Pour-Over Kettle',
    price: 620,
    category: 'Kitchenware',
    condition: 'New',
    status: 'In Stock',
    description:
      'Hand-hammered solid brass gooseneck kettle designed for precision pour-over coffee or mint tea service. Finished with a heat-resistant wrapped wooden handle.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F4F2ED"/>
        <circle cx="300" cy="300" r="210" fill="#EAE4D6"/>
        <ellipse cx="300" cy="468" rx="130" ry="20" fill="#D5CCB8"/>
        <path d="M180 340 c0 -80 40 -125 120 -125 s120 45 120 125 c0 65 -35 120 -120 120 s-120 -55 -120 -120 z" fill="#D4A64A" stroke="#7A581B" stroke-width="5"/>
        <ellipse cx="300" cy="215" rx="70" ry="18" fill="#E3BC6B" stroke="#7A581B" stroke-width="4"/>
        <circle cx="300" cy="182" r="16" fill="#5A3A22"/>
        <path d="M185 335 c-55 5 -65 -55 -105 -105" fill="none" stroke="#B88B32" stroke-width="18" stroke-linecap="round"/>
        <path d="M415 260 c55 0 65 95 5 130" fill="none" stroke="#5A3A22" stroke-width="18" stroke-linecap="round"/>
        <circle cx="265" cy="320" r="8" fill="#F5DE9E" opacity="0.6"/>
        <circle cx="330" cy="360" r="10" fill="#F5DE9E" opacity="0.5"/>
        <circle cx="290" cy="390" r="7" fill="#F5DE9E" opacity="0.5"/>
      </svg>
    `),
  },
  {
    id: 'prod-4',
    title: 'Cedarwood Serving Board',
    price: 260,
    category: 'Woodwork',
    condition: 'New',
    status: 'In Stock',
    description:
      'Fragrant Atlas cedarwood serving board carved from a single plank with a smooth chamfered edge and hanging loop. Hand-rubbed with food-safe beeswax polish.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 4,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F3F0EB"/>
        <circle cx="300" cy="300" r="210" fill="#E7E0D5"/>
        <ellipse cx="300" cy="430" rx="170" ry="22" fill="#D2C8B9"/>
        <rect x="268" y="108" width="64" height="86" rx="20" fill="#8C5E3C" stroke="#5A3A22" stroke-width="5"/>
        <circle cx="300" cy="138" r="12" fill="#E7E0D5" stroke="#5A3A22" stroke-width="4"/>
        <rect x="155" y="182" width="290" height="236" rx="28" fill="#A06B44" stroke="#5A3A22" stroke-width="5"/>
        <g stroke="#7A4E2D" stroke-width="3" opacity="0.5" fill="none">
          <path d="M185 225 q115 16 230 0"/>
          <path d="M180 275 q120 -12 240 0"/>
          <path d="M185 325 q115 18 230 0"/>
          <path d="M182 375 q118 -10 236 0"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'prod-5',
    title: 'Zellige Tile Coaster Set (4-Pack)',
    price: 190,
    category: 'Ceramics',
    condition: 'New',
    status: 'In Stock',
    description:
      'Set of four hand-glazed geometric coasters inspired by classic Meknes and Fez zellige mosaic patterns. Cork-backed to protect wood and stone tabletops.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F4F2EE"/>
        <circle cx="300" cy="300" r="210" fill="#E6E2DA"/>
        <g transform="translate(155,155)">
          <rect x="0" y="0" width="132" height="132" rx="14" fill="#1E3A5F" stroke="#FFFFFF" stroke-width="5"/>
          <polygon points="66,22 110,66 66,110 22,66" fill="#FAF8F4"/>
          <circle cx="66" cy="66" r="16" fill="#2B5B84"/>
        </g>
        <g transform="translate(313,155)">
          <rect x="0" y="0" width="132" height="132" rx="14" fill="#2F6B5E" stroke="#FFFFFF" stroke-width="5"/>
          <polygon points="66,22 110,66 66,110 22,66" fill="#FAF8F4"/>
          <circle cx="66" cy="66" r="16" fill="#2F6B5E"/>
        </g>
        <g transform="translate(155,313)">
          <rect x="0" y="0" width="132" height="132" rx="14" fill="#C46B4B" stroke="#FFFFFF" stroke-width="5"/>
          <polygon points="66,22 110,66 66,110 22,66" fill="#FAF8F4"/>
          <circle cx="66" cy="66" r="16" fill="#C46B4B"/>
        </g>
        <g transform="translate(313,313)">
          <rect x="0" y="0" width="132" height="132" rx="14" fill="#C69A42" stroke="#FFFFFF" stroke-width="5"/>
          <polygon points="66,22 110,66 66,110 22,66" fill="#FAF8F4"/>
          <circle cx="66" cy="66" r="16" fill="#C69A42"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'prod-6',
    title: 'Indigo Dyed Linen Table Runner',
    price: 390,
    category: 'Textiles',
    condition: 'Handmade',
    status: 'In Stock',
    description:
      'Small-batch woven flax linen runner hand-dipped in natural indigo baths for an organic ombré tone. Generously sized at 220 × 40 cm with hand-finished hems.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 6,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F2F3F5"/>
        <circle cx="300" cy="300" r="210" fill="#E3E6EC"/>
        <ellipse cx="300" cy="468" rx="150" ry="20" fill="#CFD4DD"/>
        <rect x="195" y="135" width="210" height="315" rx="12" fill="#2A4365" stroke="#1A365D" stroke-width="5"/>
        <rect x="195" y="185" width="210" height="26" fill="#FAF8F4" opacity="0.88"/>
        <rect x="195" y="226" width="210" height="10" fill="#FAF8F4" opacity="0.6"/>
        <rect x="195" y="345" width="210" height="14" fill="#FAF8F4" opacity="0.65"/>
        <rect x="195" y="376" width="210" height="28" fill="#FAF8F4" opacity="0.9"/>
        <g stroke="#2A4365" stroke-width="5" stroke-linecap="round">
          <line x1="215" y1="450" x2="215" y2="478"/>
          <line x1="245" y1="450" x2="245" y2="478"/>
          <line x1="275" y1="450" x2="275" y2="478"/>
          <line x1="305" y1="450" x2="305" y2="478"/>
          <line x1="335" y1="450" x2="335" y2="478"/>
          <line x1="365" y1="450" x2="365" y2="478"/>
          <line x1="388" y1="450" x2="388" y2="478"/>
        </g>
      </svg>
    `),
  },
  {
    id: 'prod-7',
    title: 'Carved Olivewood Mortar & Pestle',
    price: 310,
    category: 'Kitchenware',
    condition: 'Vintage / One-of-a-Kind',
    status: 'In Stock',
    description:
      'Hand-turned from aged olivewood showcasing rich swirling grain patterns. Heavy and balanced for crushing spices, herbs, and garlic with effortless precision.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F4F1EC"/>
        <circle cx="300" cy="300" r="210" fill="#E9E2D5"/>
        <ellipse cx="300" cy="462" rx="125" ry="20" fill="#D4C9B8"/>
        <path d="M355 155 l55 15 -72 175 -45 -18 z" fill="#8E6234" stroke="#54381A" stroke-width="5" stroke-linejoin="round"/>
        <path d="M165 290 h270 l-26 115 c-10 38 -42 58 -109 58 s-99 -20 -109 -58 z" fill="#A67441" stroke="#54381A" stroke-width="5"/>
        <ellipse cx="300" cy="290" rx="135" ry="28" fill="#C4935E" stroke="#54381A" stroke-width="5"/>
        <path d="M195 360 q105 26 210 0" fill="none" stroke="#6E4922" stroke-width="4" opacity="0.5"/>
        <path d="M210 405 q90 18 180 0" fill="none" stroke="#6E4922" stroke-width="4" opacity="0.45"/>
      </svg>
    `),
  },
  {
    id: 'prod-8',
    title: 'Woven Palm Market Basket',
    price: 220,
    category: 'Accessories',
    condition: 'New',
    status: 'Sold Out',
    description:
      'Classic braided palm leaf basket with double stitched leather shoulder straps. Roomy enough for market mornings, beach days, or stylish home storage. Currently sold out until the next artisan batch.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 8,
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F5F2EB"/>
        <circle cx="300" cy="300" r="210" fill="#EAE4D3"/>
        <ellipse cx="300" cy="468" rx="150" ry="20" fill="#D5CCB6"/>
        <path d="M235 235 c0 -95 130 -95 130 0" fill="none" stroke="#7A482A" stroke-width="14" stroke-linecap="round"/>
        <path d="M135 245 h330 l-48 205 c-6 18 -20 26 -40 26 h-154 c-20 0 -34 -8 -40 -26 z" fill="#D9BE87" stroke="#8A6E36" stroke-width="5"/>
        <g stroke="#B89B5E" stroke-width="4" fill="none">
          <line x1="150" y1="295" x2="450" y2="295"/>
          <line x1="162" y1="345" x2="438" y2="345"/>
          <line x1="175" y1="395" x2="425" y2="395"/>
          <line x1="186" y1="435" x2="414" y2="435"/>
        </g>
        <path d="M210 245 v55 M390 245 v55" stroke="#7A482A" stroke-width="10" stroke-linecap="round"/>
      </svg>
    `),
  },
];

// ==========================================
// SAFE STORAGE & IMAGE HELPERS
// ==========================================
function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Unable to load "${key}" from localStorage:`, err);
    return fallback;
  }
}

function saveToStorage(key, value, onError) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Unable to save "${key}" to localStorage:`, err);
    if (onError) onError(err);
    return false;
  }
}

function formatPrice(amount, currency = 'MAD') {
  const num = Number(amount) || 0;
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${formatted} ${currency}`;
}

function sanitizePhone(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

// Compresses large uploaded images onto an offscreen canvas so localStorage stays healthy
function readAndCompressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      if (file.size < 250 * 1024) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const MAX_DIM = 900;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  // Persisted State
  const [storeSettings, setStoreSettings] = useState(() => ({
    ...DEFAULT_STORE_SETTINGS,
    ...loadFromStorage(STORAGE_KEYS.SETTINGS, DEFAULT_STORE_SETTINGS),
  }));
  const [products, setProducts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PRODUCTS, SAMPLE_PRODUCTS)
  );
  const [cart, setCart] = useState(() => loadFromStorage(STORAGE_KEYS.CART, []));
  const [adminPasscode, setAdminPasscode] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.PASSCODE, DEFAULT_ADMIN_PASSCODE);
    return typeof saved === 'string' && saved.length >= 4
      ? saved
      : DEFAULT_ADMIN_PASSCODE;
  });

  // Admin Session State (always locked on reload)
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminTab, setAdminTab] = useState('products'); // 'products' | 'form' | 'settings' | 'security' | 'backup'
  const [editingProduct, setEditingProduct] = useState(null);

  // Storefront UI State
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQty, setDetailQty] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' | 'whatsapp' | 'card'
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [cardDemo, setCardDemo] = useState({
    holder: '',
    number: '',
    expiry: '',
    cvv: '',
  });
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  // Admin Forms State
  const [adminSearch, setAdminSearch] = useState('');
  const [productForm, setProductForm] = useState({
    title: '',
    price: '',
    category: '',
    condition: 'New',
    status: 'In Stock',
    description: '',
    image: '',
  });
  const [productFormError, setProductFormError] = useState('');

  const [settingsForm, setSettingsForm] = useState(storeSettings);
  const [currencyMode, setCurrencyMode] = useState(() =>
    ['MAD', 'USD', 'EUR', 'GBP'].includes(storeSettings.currency)
      ? storeSettings.currency
      : 'CUSTOM'
  );
  const [customCurrency, setCustomCurrency] = useState(() =>
    ['MAD', 'USD', 'EUR', 'GBP'].includes(storeSettings.currency)
      ? ''
      : storeSettings.currency
  );

  // Security / Change Passcode Form State
  const [secForm, setSecForm] = useState({
    current: '',
    next: '',
    confirm: '',
  });
  const [secShow, setSecShow] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [secError, setSecError] = useState('');

  // Custom Confirmation Dialog State
  const [confirmModal, setConfirmModal] = useState(null);
  // { title, message, confirmLabel, variant: 'danger' | 'primary', onConfirm }

  // Toasts & Refs
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);
  const fileUploadRef = useRef(null);
  const importInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  // Sync document title dynamically
  useEffect(() => {
    document.title = `${storeSettings.name} — ${storeSettings.tagline}`;
  }, [storeSettings.name, storeSettings.tagline]);

  // Persist to localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PRODUCTS, products, () => {
      showToast(
        'Browser storage is full. Try smaller images or export a JSON backup.',
        'error'
      );
    });
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SETTINGS, storeSettings);
  }, [storeSettings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PASSCODE, adminPasscode);
  }, [adminPasscode]);

  // Sync settings form when storeSettings change
  useEffect(() => {
    setSettingsForm(storeSettings);
    if (['MAD', 'USD', 'EUR', 'GBP'].includes(storeSettings.currency)) {
      setCurrencyMode(storeSettings.currency);
    } else {
      setCurrencyMode('CUSTOM');
      setCustomCurrency(storeSettings.currency);
    }
  }, [storeSettings]);

  // Escape key closes topmost modal/drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (confirmModal) setConfirmModal(null);
      else if (showAdminLogin) setShowAdminLogin(false);
      else if (showAdminPanel) setShowAdminPanel(false);
      else if (selectedProduct) setSelectedProduct(null);
      else if (isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmModal, showAdminLogin, showAdminPanel, selectedProduct, isCartOpen]);

  // Derived Categories
  const categories = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.category && p.category.trim()) set.add(p.category.trim());
    });
    return ['All', ...Array.from(set)];
  }, [products]);

  const existingCategoryNames = useMemo(
    () => categories.filter((c) => c !== 'All'),
    [categories]
  );

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }, [products, searchQuery, selectedCategory, sortBy]);

  const adminFilteredProducts = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q)
    );
  }, [products, adminSearch]);

  // Cart Calculations
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [cart]
  );

  const isUsingDefaultPasscode = adminPasscode === DEFAULT_ADMIN_PASSCODE;

  // Cart Actions
  const addToCart = (product, qty = 1) => {
    if (product.status === 'Sold Out') {
      showToast('This item is currently sold out.', 'error');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: Math.min(20, i.quantity + qty) }
            : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: qty,
        },
      ];
    });
    showToast(`Added "${product.title}" to cart.`);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // WhatsApp Message Builder
  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello ${storeSettings.name}! I would like to place an order:`,
      '',
      ...cart.map(
        (item, idx) =>
          `${idx + 1}. ${item.title} × ${item.quantity} — ${formatPrice(
            item.price * item.quantity,
            storeSettings.currency
          )}`
      ),
      '',
      `*Total:* ${formatPrice(cartSubtotal, storeSettings.currency)}`,
    ];
    if (customerInfo.name) lines.push(`*Name:* ${customerInfo.name}`);
    if (customerInfo.phone) lines.push(`*Phone:* ${customerInfo.phone}`);
    if (customerInfo.address) lines.push(`*Address:* ${customerInfo.address}`);
    if (customerInfo.notes) lines.push(`*Notes:* ${customerInfo.notes}`);
    return lines.join('\n');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerInfo.name.trim()) {
      showToast('Please enter your name.', 'error');
      return;
    }
    if (paymentMethod !== 'whatsapp' && !customerInfo.phone.trim()) {
      showToast('Please enter your phone number.', 'error');
      return;
    }
    const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot = {
      orderId,
      method: paymentMethod,
      total: cartSubtotal,
      currency: storeSettings.currency,
      customer: { ...customerInfo },
      whatsAppMessage: buildWhatsAppMessage(),
    };
    setOrderConfirmation(snapshot);
    if (paymentMethod !== 'whatsapp') {
      setCart([]);
      showToast(`Order ${orderId} confirmed!`);
    } else {
      showToast('WhatsApp order summary ready!');
    }
    setCheckoutStep('success');
  };

  const handleCopyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Message copied to clipboard.');
    } catch {
      showToast('Could not copy automatically.', 'error');
    }
  };

  // Admin Login / Logout
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginInput === adminPasscode) {
      setIsAdminUnlocked(true);
      setShowAdminLogin(false);
      setLoginInput('');
      setLoginError('');
      setShowLoginPass(false);
      showToast('Admin Mode unlocked.');
    } else {
      setLoginError('Incorrect passcode. Please try again.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminUnlocked(false);
    setShowAdminPanel(false);
    setEditingProduct(null);
    showToast('Logged out of Admin Mode.');
  };

  // Product Form Helpers
  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      title: '',
      price: '',
      category: existingCategoryNames[0] || 'Ceramics',
      condition: 'New',
      status: 'In Stock',
      description: '',
      image: '',
    });
    setProductFormError('');
    setAdminTab('form');
    setShowAdminPanel(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      title: product.title,
      price: String(product.price),
      category: product.category,
      condition: product.condition || 'New',
      status: product.status,
      description: product.description,
      image: product.image,
    });
    setProductFormError('');
    setAdminTab('form');
    setShowAdminPanel(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WebP, etc.).', 'error');
      return;
    }
    try {
      const dataUrl = await readAndCompressImage(file);
      setProductForm((prev) => ({ ...prev, image: dataUrl }));
      showToast('Image loaded and ready.');
    } catch (err) {
      showToast(err.message || 'Image upload failed.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const title = productForm.title.trim();
    const price = parseFloat(productForm.price);
    const category = productForm.category.trim();
    const condition = productForm.condition.trim() || 'New';
    const description = productForm.description.trim();

    if (!title) {
      setProductFormError('Product title is required.');
      return;
    }
    if (isNaN(price) || price <= 0) {
      setProductFormError('Enter a valid positive price.');
      return;
    }
    if (!category) {
      setProductFormError('Category is required.');
      return;
    }

    const fallbackImage = svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="#F2EFEA"/>
        <rect x="170" y="170" width="260" height="260" rx="28" fill="#E5DFD6"/>
        <text x="300" y="308" font-family="sans-serif" font-size="22" fill="#78716C" text-anchor="middle">${title.slice(0, 18)}</text>
      </svg>
    `);

    const finalImage = productForm.image.trim() || fallbackImage;

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                title,
                price,
                category,
                condition,
                status: productForm.status,
                description: description || 'Handcrafted artisan piece.',
                image: finalImage,
              }
            : p
        )
      );
      showToast(`Updated "${title}".`);
    } else {
      setProducts((prev) => [
        {
          id: `prod-${Date.now()}`,
          title,
          price,
          category,
          condition,
          status: productForm.status,
          description: description || 'Handcrafted artisan piece.',
          image: finalImage,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
      showToast(`Added "${title}" to storefront.`);
    }

    setEditingProduct(null);
    setAdminTab('products');
  };

  const toggleProductStatus = (product) => {
    const nextStatus = product.status === 'In Stock' ? 'Sold Out' : 'In Stock';
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, status: nextStatus } : p))
    );
    showToast(`"${product.title}" marked as ${nextStatus}.`);
  };

  const requestDeleteProduct = (product) => {
    setConfirmModal({
      title: 'Delete Product?',
      message: `Are you sure you want to permanently remove "${product.title}" from your storefront?`,
      confirmLabel: 'Delete Product',
      variant: 'danger',
      onConfirm: () => {
        setProducts((prev) => prev.filter((p) => p.id !== product.id));
        setCart((prev) => prev.filter((i) => i.id !== product.id));
        showToast(`Deleted "${product.title}".`);
        setConfirmModal(null);
      },
    });
  };

  // Save Store Settings
  const handleSaveSettings = (e) => {
    e.preventDefault();
    if (!settingsForm.name.trim()) {
      showToast('Store name cannot be empty.', 'error');
      return;
    }
    const resolvedCurrency =
      currencyMode === 'CUSTOM'
        ? customCurrency.trim().toUpperCase() || 'MAD'
        : currencyMode;

    setStoreSettings({
      name: settingsForm.name.trim(),
      tagline: settingsForm.tagline.trim(),
      description: settingsForm.description.trim(),
      currency: resolvedCurrency,
      whatsapp: settingsForm.whatsapp.trim(),
      contactEmail: settingsForm.contactEmail.trim(),
      location: settingsForm.location.trim(),
    });
    showToast('Store settings saved and updated live!');
  };

  // Change Admin Passcode
  const handleChangePasscode = (e) => {
    e.preventDefault();
    setSecError('');
    if (secForm.current !== adminPasscode) {
      setSecError('Current passcode is incorrect.');
      return;
    }
    if (secForm.next.length < 4) {
      setSecError('New passcode must be at least 4 characters.');
      return;
    }
    if (secForm.next !== secForm.confirm) {
      setSecError('New passcode and confirmation do not match.');
      return;
    }
    if (secForm.next === secForm.current) {
      setSecError('New passcode must be different from your current passcode.');
      return;
    }

    setAdminPasscode(secForm.next);
    setSecForm({ current: '', next: '', confirm: '' });
    setSecShow({ current: false, next: false, confirm: false });
    showToast(
      'Admin passcode updated! Use your new passcode next time you unlock.'
    );
  };

  const requestResetPasscode = () => {
    setConfirmModal({
      title: 'Reset Passcode to Default?',
      message: `This will reset your admin passcode back to "${DEFAULT_ADMIN_PASSCODE}".`,
      confirmLabel: 'Reset to Default',
      variant: 'danger',
      onConfirm: () => {
        setAdminPasscode(DEFAULT_ADMIN_PASSCODE);
        setSecForm({ current: '', next: '', confirm: '' });
        setSecError('');
        showToast(`Passcode reset to default (${DEFAULT_ADMIN_PASSCODE}).`);
        setConfirmModal(null);
      },
    });
  };

  // Backup Export / Import / Reset Catalog
  const handleExportJSON = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      storeSettings,
      products,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `store-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported (passcode excluded for safety).');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.products)) {
          throw new Error('Missing valid "products" array in JSON file.');
        }
        if (!parsed.storeSettings || typeof parsed.storeSettings !== 'object') {
          throw new Error('Missing valid "storeSettings" object in JSON file.');
        }
        setProducts(parsed.products);
        setStoreSettings((prev) => ({ ...prev, ...parsed.storeSettings }));
        showToast(`Imported ${parsed.products.length} products and store settings.`);
      } catch (err) {
        showToast(`Import failed: ${err.message}`, 'error');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const requestResetCatalog = () => {
    setConfirmModal({
      title: 'Reset Catalog to Sample Data?',
      message:
        'This restores the 8 default products and default store settings. Your custom admin passcode will remain unchanged.',
      confirmLabel: 'Reset Catalog',
      variant: 'danger',
      onConfirm: () => {
        setProducts(SAMPLE_PRODUCTS);
        setStoreSettings(DEFAULT_STORE_SETTINGS);
        setSelectedCategory('All');
        showToast('Catalog and store settings reset to defaults.');
        setConfirmModal(null);
      },
    });
  };

  const scrollToCollection = () => {
    document
      .getElementById('collection-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] flex flex-col font-sans antialiased">
      {/* Admin Mode Active Top Bar */}
      {isAdminUnlocked && (
        <div className="bg-slate-950 text-amber-300 border-b border-amber-500/30 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Admin Mode Active</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={openAddProduct}
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-800 text-slate-100 font-medium hover:bg-slate-700 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Product
              </button>
              <button
                onClick={() => {
                  setAdminTab('products');
                  setShowAdminPanel(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                Manage Store
              </button>
              <button
                onClick={handleAdminLogout}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-700 text-slate-200 hover:bg-slate-800 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Top Navigation Bar */}
      <header
        className={`sticky ${
          isAdminUnlocked ? 'top-11' : 'top-0'
        } z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/80`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand with minimalist geometric logo */}
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-stone-900 group-hover:text-amber-800 transition leading-none">
                {storeSettings.name}
              </h1>
              <p className="hidden sm:block text-[11px] text-stone-500 mt-1 truncate max-w-[220px]">
                {storeSettings.tagline}
              </p>
            </div>
          </button>

          {/* Desktop Live Search */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, categories..."
              className="w-full pl-10 pr-8 py-2 text-sm bg-white border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-stone-900/10 focus:border-stone-400 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileSearchOpen((v) => !v)}
              className="md:hidden p-2.5 rounded-full text-stone-700 hover:bg-stone-200/70 transition cursor-pointer"
              aria-label="Toggle search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                setCheckoutStep('cart');
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-amber-500 text-stone-950 text-[11px] font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 pb-3 pt-1 border-t border-stone-200/70 bg-[#FAF9F6]">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-8 py-2 text-sm bg-white border border-stone-200 rounded-full focus:outline-none focus:border-stone-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pt-12 sm:pb-12">
        <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-stone-800 to-[#3D2B22] text-stone-50 p-7 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-200 text-xs font-medium tracking-wide uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {storeSettings.tagline}
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
              {storeSettings.name}
            </h2>
            <p className="mt-4 text-stone-300 text-sm sm:text-base lg:text-lg leading-relaxed">
              {storeSettings.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={scrollToCollection}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-stone-950 font-semibold text-sm hover:bg-amber-400 transition cursor-pointer"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="inline-flex items-center px-3.5 py-2 rounded-full bg-white/10 text-xs text-stone-200">
                {products.length} {products.length === 1 ? 'piece' : 'pieces'} in catalog
              </span>
            </div>
          </div>
          <div className="hidden md:block absolute -right-20 -bottom-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
          <div className="hidden md:block absolute -right-6 -bottom-10 w-56 h-56 rounded-full border border-amber-400/20 pointer-events-none" />
        </div>
      </section>

      {/* Main Catalog */}
      <main
        id="collection-section"
        className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16"
      >
        {/* Filter & Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-stone-900 text-white'
                      : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-stone-500">Sort:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-1.5 text-sm bg-white border border-stone-200 rounded-full text-stone-800 font-medium focus:outline-none focus:border-stone-400 cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-stone-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Results Meta */}
        <div className="flex items-center justify-between py-4 text-xs text-stone-500">
          <span>
            Showing <strong className="text-stone-800">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
          {isAdminUnlocked && (
            <button
              onClick={openAddProduct}
              className="inline-flex items-center gap-1 text-amber-800 font-semibold hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add New Product
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-stone-200">
            <Package className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <h3 className="text-base font-medium text-stone-800">
              No matching products
            </h3>
            <p className="text-sm text-stone-500 mt-1">
              Try clearing your search or picking a different category.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => {
              const isSoldOut = product.status === 'Sold Out';
              return (
                <article
                  key={product.id}
                  className={`group bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col transition-all hover:shadow-lg hover:shadow-stone-200/60 hover:-translate-y-0.5 ${
                    isSoldOut ? 'opacity-85' : ''
                  }`}
                >
                  <div
                    onClick={() => {
                      setSelectedProduct(product);
                      setDetailQty(1);
                    }}
                    className="relative aspect-square bg-stone-100 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isSoldOut ? 'grayscale-[35%] opacity-75' : ''
                      }`}
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-medium text-stone-700 shadow-xs">
                        {product.category}
                      </span>
                      {product.condition && (
                        <span className="px-2 py-1 rounded-full bg-stone-900/75 backdrop-blur-sm text-[10px] font-medium text-white">
                          {product.condition}
                        </span>
                      )}
                    </div>
                    <span
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-xs ${
                        isSoldOut
                          ? 'bg-stone-900 text-white'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200/80'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <button
                      onClick={() => {
                        setSelectedProduct(product);
                        setDetailQty(1);
                      }}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-medium text-stone-900 text-sm sm:text-base line-clamp-1 group-hover:text-amber-800 transition">
                        {product.title}
                      </h3>
                    </button>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-1 leading-relaxed flex-1">
                      {product.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                      <span className="font-semibold text-stone-900 text-sm sm:text-base">
                        {formatPrice(product.price, storeSettings.currency)}
                      </span>
                      <button
                        disabled={isSoldOut}
                        onClick={() => addToCart(product, 1)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                          isSoldOut
                            ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                            : 'bg-stone-900 text-white hover:bg-amber-800 cursor-pointer'
                        }`}
                      >
                        {isSoldOut ? 'Sold Out' : 'Add to Cart'}
                      </button>
                    </div>

                    {/* Admin-Only Card Controls */}
                    {isAdminUnlocked && (
                      <div className="mt-3 pt-2.5 border-t border-dashed border-amber-300 flex items-center gap-2">
                        <button
                          onClick={() => openEditProduct(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 text-xs font-medium hover:bg-amber-100 cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          onClick={() => requestDeleteProduct(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-50 text-red-700 border border-red-200 text-xs font-medium hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-stone-100">
            <div className="md:col-span-2 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-stone-900 text-amber-400 flex items-center justify-center">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-stone-900 text-base">
                  {storeSettings.name}
                </span>
              </div>
              <p className="text-xs font-medium text-amber-800">
                {storeSettings.tagline}
              </p>
              <p className="text-xs text-stone-500 max-w-xl leading-relaxed">
                {storeSettings.description}
              </p>
            </div>
            <div className="space-y-2 text-xs text-stone-600">
              <p className="font-semibold text-stone-900">Contact</p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-stone-400" />
                {storeSettings.location}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-stone-400" />
                {storeSettings.contactEmail}
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-stone-400" />
                WhatsApp: +{sanitizePhone(storeSettings.whatsapp)}
              </p>
            </div>
          </div>

          <div className="pt-6 flex items-center justify-between text-xs text-stone-400">
            <p>
              © {new Date().getFullYear()} {storeSettings.name}. All rights reserved.
            </p>
            {/* Discreet Admin Access */}
            <button
              onClick={() => {
                if (isAdminUnlocked) {
                  setShowAdminPanel(true);
                } else {
                  setLoginInput('');
                  setLoginError('');
                  setShowLoginPass(false);
                  setShowAdminLogin(true);
                }
              }}
              className="inline-flex items-center gap-1.5 text-stone-400 hover:text-stone-700 transition cursor-pointer"
              title="Store Admin"
            >
              {isAdminUnlocked ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-amber-600" />
                  <span className="text-amber-700 font-medium">Admin Panel</span>
                </>
              ) : (
                <>
                  <Lock className="w-3 h-3" />
                  <span>Admin</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* ==========================================
          PRODUCT DETAIL MODAL
          ========================================== */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-stone-100 aspect-square md:aspect-auto">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="md:hidden absolute top-3 right-3 p-2 rounded-full bg-white/90 text-stone-800 shadow"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 text-[11px] font-medium">
                    {selectedProduct.category}
                  </span>
                  {selectedProduct.condition && (
                    <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-medium">
                      {selectedProduct.condition}
                    </span>
                  )}
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      selectedProduct.status === 'Sold Out'
                        ? 'bg-stone-900 text-white'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {selectedProduct.status}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="hidden md:flex p-1.5 rounded-full text-stone-400 hover:text-stone-800 hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-stone-900 mt-4">
                {selectedProduct.title}
              </h2>
              <p className="text-2xl font-semibold text-amber-800 mt-2">
                {formatPrice(selectedProduct.price, storeSettings.currency)}
              </p>

              <p className="text-sm text-stone-600 leading-relaxed mt-4 flex-1">
                {selectedProduct.description}
              </p>

              <div className="mt-6 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 text-xs text-stone-600 space-y-1">
                <p className="font-semibold text-stone-800">
                  Sold by {storeSettings.name}
                </p>
                <p>{storeSettings.location}</p>
                <p>{storeSettings.contactEmail}</p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="inline-flex items-center border border-stone-200 rounded-full bg-white">
                  <button
                    disabled={selectedProduct.status === 'Sold Out' || detailQty <= 1}
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-stone-600 hover:text-stone-900 disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">
                    {detailQty}
                  </span>
                  <button
                    disabled={selectedProduct.status === 'Sold Out' || detailQty >= 10}
                    onClick={() => setDetailQty((q) => Math.min(10, q + 1))}
                    className="p-2.5 text-stone-600 hover:text-stone-900 disabled:opacity-30 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  disabled={selectedProduct.status === 'Sold Out'}
                  onClick={() => {
                    addToCart(selectedProduct, detailQty);
                    setSelectedProduct(null);
                  }}
                  className={`flex-1 py-3 px-5 rounded-full text-sm font-semibold transition ${
                    selectedProduct.status === 'Sold Out'
                      ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      : 'bg-stone-900 text-white hover:bg-amber-800 cursor-pointer'
                  }`}
                >
                  {selectedProduct.status === 'Sold Out'
                    ? 'Currently Sold Out'
                    : `Add to Cart · ${formatPrice(
                        selectedProduct.price * detailQty,
                        storeSettings.currency
                      )}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          SLIDE-OUT CART DRAWER & 3-METHOD CHECKOUT
          ========================================== */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-xs flex justify-end"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-stone-800" />
                <h2 className="font-semibold text-stone-900">
                  {checkoutStep === 'cart' && `Your Cart (${cartCount})`}
                  {checkoutStep === 'checkout' && 'Checkout'}
                  {checkoutStep === 'success' && 'Order Confirmation'}
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-full text-stone-500 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {checkoutStep === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="py-16 text-center">
                      <ShoppingBag className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                      <p className="text-sm font-medium text-stone-700">
                        Your cart is empty
                      </p>
                      <p className="text-xs text-stone-500 mt-1">
                        Browse {storeSettings.name} to add handcrafted pieces.
                      </p>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3.5 pb-4 border-b border-stone-100"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-20 h-20 rounded-xl object-cover bg-stone-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-medium text-stone-900 truncate">
                              {item.title}
                            </h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-stone-400 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-stone-500 mt-0.5">
                            {formatPrice(item.price, storeSettings.currency)}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center border border-stone-200 rounded-full">
                              <button
                                onClick={() => updateCartQty(item.id, -1)}
                                className="p-1.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQty(item.id, 1)}
                                className="p-1.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-stone-900">
                              {formatPrice(
                                item.price * item.quantity,
                                storeSettings.currency
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="p-6 border-t border-stone-200 bg-stone-50/70 space-y-4">
                    <div className="flex items-center justify-between text-base font-semibold">
                      <span>Subtotal</span>
                      <span>{formatPrice(cartSubtotal, storeSettings.currency)}</span>
                    </div>
                    <button
                      onClick={() => setCheckoutStep('checkout')}
                      className="w-full py-3 rounded-full bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition cursor-pointer"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                )}
              </>
            )}

            {checkoutStep === 'checkout' && (
              <form
                onSubmit={handlePlaceOrder}
                className="flex-1 flex flex-col overflow-hidden"
              >
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="text-xs font-medium text-stone-500 hover:text-stone-900 cursor-pointer"
                  >
                    ← Back to Cart
                  </button>

                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-100 rounded-xl">
                    {[
                      { id: 'cod', label: 'Cash', icon: Banknote },
                      { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
                      { id: 'card', label: 'Card', icon: CreditCard },
                    ].map((m) => {
                      const Icon = m.icon;
                      const active = paymentMethod === m.id;
                      return (
                        <button
                          type="button"
                          key={m.id}
                          onClick={() => setPaymentMethod(m.id)}
                          className={`flex flex-col items-center gap-1 py-2 px-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                            active
                              ? 'bg-white text-stone-900 shadow-xs'
                              : 'text-stone-500 hover:text-stone-800'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {m.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Customer Details
                    </h3>
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      value={customerInfo.name}
                      onChange={(e) =>
                        setCustomerInfo((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={customerInfo.phone}
                      onChange={(e) =>
                        setCustomerInfo((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                    />
                    <input
                      type="text"
                      placeholder="Delivery Address"
                      value={customerInfo.address}
                      onChange={(e) =>
                        setCustomerInfo((p) => ({ ...p, address: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                    />
                    <textarea
                      rows={2}
                      placeholder="Order notes (optional)"
                      value={customerInfo.notes}
                      onChange={(e) =>
                        setCustomerInfo((p) => ({ ...p, notes: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500 resize-none"
                    />
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
                      <p className="text-[11px] font-semibold text-amber-900">
                        Demo / Mock Payment — no real charge
                      </p>
                      <input
                        type="text"
                        placeholder="Cardholder Name"
                        value={cardDemo.holder}
                        onChange={(e) =>
                          setCardDemo((p) => ({ ...p, holder: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="4242 •••• •••• 4242"
                        value={cardDemo.number}
                        onChange={(e) =>
                          setCardDemo((p) => ({ ...p, number: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-lg"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDemo.expiry}
                          onChange={(e) =>
                            setCardDemo((p) => ({ ...p, expiry: e.target.value }))
                          }
                          className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          value={cardDemo.cvv}
                          onChange={(e) =>
                            setCardDemo((p) => ({ ...p, cvv: e.target.value }))
                          }
                          className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'whatsapp' && (
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                      <p className="text-xs font-semibold text-emerald-900">
                        Formatted WhatsApp Preview
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed bg-white/80 p-2.5 rounded-lg border border-emerald-200/70 text-emerald-950">
                        {buildWhatsAppMessage()}
                      </pre>
                    </div>
                  )}
                </div>

                <div className="p-6 border-t border-stone-200 bg-stone-50/70 space-y-3">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(cartSubtotal, storeSettings.currency)}</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition cursor-pointer"
                  >
                    {paymentMethod === 'whatsapp'
                      ? 'Prepare WhatsApp Order'
                      : paymentMethod === 'card'
                      ? `Pay ${formatPrice(cartSubtotal, storeSettings.currency)}`
                      : 'Place Order (COD)'}
                  </button>
                </div>
              </form>
            )}

            {checkoutStep === 'success' && orderConfirmation && (
              <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center text-center justify-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-stone-900">
                  Thank you, {orderConfirmation.customer.name}!
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Order Ref:{' '}
                  <span className="font-mono font-semibold text-stone-800">
                    {orderConfirmation.orderId}
                  </span>{' '}
                  · {storeSettings.name}
                </p>
                <p className="text-sm text-stone-600 mt-3">
                  Total:{' '}
                  <strong>
                    {formatPrice(
                      orderConfirmation.total,
                      orderConfirmation.currency
                    )}
                  </strong>
                </p>

                {orderConfirmation.method === 'whatsapp' && (
                  <div className="w-full mt-5 space-y-2.5 text-left">
                    <pre className="whitespace-pre-wrap font-sans text-xs bg-stone-50 border border-stone-200 p-3 rounded-xl">
                      {orderConfirmation.whatsAppMessage}
                    </pre>
                    <a
                      href={`https://wa.me/${sanitizePhone(
                        storeSettings.whatsapp
                      )}?text=${encodeURIComponent(
                        orderConfirmation.whatsAppMessage
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send via WhatsApp
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() =>
                        handleCopyText(orderConfirmation.whatsAppMessage)
                      }
                      className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-full border border-stone-300 text-xs font-medium text-stone-700 hover:bg-stone-50 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy Message
                    </button>
                  </div>
                )}

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutStep('cart');
                  }}
                  className="mt-6 px-6 py-2.5 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================
          ADMIN LOGIN MODAL
          ========================================== */}
      {showAdminLogin && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAdminLogin(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-stone-100 text-stone-800">
                  <Lock className="w-4 h-4" />
                </div>
                <h2 className="font-semibold text-stone-900">Admin Access</h2>
              </div>
              <button
                onClick={() => setShowAdminLogin(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-stone-500 mb-4">
              {isUsingDefaultPasscode
                ? `Default test passcode: ${DEFAULT_ADMIN_PASSCODE} (changeable inside Admin Settings)`
                : 'Enter your custom admin passcode'}
            </p>
            <form onSubmit={handleAdminLogin} className="space-y-3">
              <div className="relative">
                <input
                  autoFocus
                  type={showLoginPass ? 'text' : 'password'}
                  placeholder="Passcode"
                  value={loginInput}
                  onChange={(e) => {
                    setLoginInput(e.target.value);
                    setLoginError('');
                  }}
                  className="w-full pl-4 pr-10 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900/10 focus:border-stone-500"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showLoginPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {loginError && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {loginError}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition cursor-pointer"
              >
                Unlock Admin Panel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          CUSTOM CONFIRMATION DIALOG
          ========================================== */}
      {confirmModal && (
        <div
          className="fixed inset-0 z-[60] bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setConfirmModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-stone-900">
              {confirmModal.title}
            </h3>
            <p className="text-sm text-stone-600 mt-2">{confirmModal.message}</p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-full border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className={`px-4 py-2 rounded-full text-xs font-semibold text-white cursor-pointer ${
                  confirmModal.variant === 'danger'
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-stone-900 hover:bg-stone-800'
                }`}
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TABBED ADMIN PANEL MODAL (5 TABS)
          ========================================== */}
      {isAdminUnlocked && showAdminPanel && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
          onClick={() => setShowAdminPanel(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full h-[92vh] shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 bg-slate-950 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <div>
                  <h2 className="font-semibold text-sm sm:text-base">
                    {storeSettings.name} — Admin Panel
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    {products.length} products · Currency: {storeSettings.currency}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAdminPanel(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 5 Tabs */}
            <div className="px-4 sm:px-6 py-2.5 border-b border-stone-200 bg-stone-50 flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: 'products', label: 'Products' },
                {
                  id: 'form',
                  label: editingProduct ? 'Edit Product' : '+ Add Product',
                },
                { id: 'settings', label: 'Store Settings' },
                { id: 'security', label: 'Security' },
                { id: 'backup', label: 'Backup' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    if (t.id === 'form' && !editingProduct) {
                      openAddProduct();
                    } else {
                      setAdminTab(t.id);
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    adminTab === t.id
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-200/70'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {/* TAB 1: PRODUCTS */}
              {adminTab === 'products' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="relative flex-1 max-w-sm">
                      <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Filter catalog..."
                        value={adminSearch}
                        onChange={(e) => setAdminSearch(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <button
                      onClick={openAddProduct}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-stone-950 text-xs font-semibold hover:bg-amber-400 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Product
                    </button>
                  </div>

                  <div className="border border-stone-200 rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider text-[10px]">
                          <tr>
                            <th className="py-3 px-4">Product</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Price</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                          {adminFilteredProducts.map((p) => (
                            <tr key={p.id} className="hover:bg-stone-50/70">
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={p.image}
                                    alt={p.title}
                                    className="w-10 h-10 rounded-lg object-cover bg-stone-100 shrink-0"
                                  />
                                  <span className="font-medium text-stone-900">
                                    {p.title}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-stone-600">
                                {p.category}
                              </td>
                              <td className="py-3 px-4 font-semibold text-stone-900">
                                {formatPrice(p.price, storeSettings.currency)}
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => toggleProductStatus(p)}
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition ${
                                    p.status === 'Sold Out'
                                      ? 'bg-stone-900 text-white hover:bg-stone-700'
                                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                  }`}
                                >
                                  {p.status}
                                </button>
                              </td>
                              <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                                <button
                                  onClick={() => openEditProduct(p)}
                                  className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100 font-medium cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => requestDeleteProduct(p)}
                                  className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 font-medium cursor-pointer"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ADD / EDIT PRODUCT */}
              {adminTab === 'form' && (
                <form
                  onSubmit={handleSaveProduct}
                  className="max-w-2xl mx-auto space-y-4"
                >
                  <h3 className="text-base font-semibold text-stone-900">
                    {editingProduct
                      ? `Editing "${editingProduct.title}"`
                      : 'Add New Product'}
                  </h3>

                  {productFormError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {productFormError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Title *
                      </label>
                      <input
                        type="text"
                        value={productForm.title}
                        onChange={(e) =>
                          setProductForm((p) => ({ ...p, title: e.target.value }))
                        }
                        placeholder="e.g., Hand-Thrown Clay Pitcher"
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Price ({storeSettings.currency}) *
                      </label>
                      <input
                        type="number"
                        step="any"
                        min="0"
                        value={productForm.price}
                        onChange={(e) =>
                          setProductForm((p) => ({ ...p, price: e.target.value }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Category *
                      </label>
                      <input
                        list="cat-list"
                        value={productForm.category}
                        onChange={(e) =>
                          setProductForm((p) => ({
                            ...p,
                            category: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                      <datalist id="cat-list">
                        {existingCategoryNames.map((c) => (
                          <option key={c} value={c} />
                        ))}
                      </datalist>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Condition
                      </label>
                      <input
                        type="text"
                        value={productForm.condition}
                        onChange={(e) =>
                          setProductForm((p) => ({
                            ...p,
                            condition: e.target.value,
                          }))
                        }
                        placeholder="New, Handmade, Vintage"
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Stock Status
                      </label>
                      <select
                        value={productForm.status}
                        onChange={(e) =>
                          setProductForm((p) => ({ ...p, status: e.target.value }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl bg-white focus:outline-none focus:border-stone-500"
                      >
                        <option value="In Stock">In Stock</option>
                        <option value="Sold Out">Sold Out</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500 resize-none"
                    />
                  </div>

                  {/* Image Upload + URL */}
                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                    <label className="block text-xs font-semibold text-stone-800">
                      Product Image (Upload File or Paste URL)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3 items-start">
                      <div className="w-24 h-24 rounded-xl border border-stone-200 bg-white overflow-hidden flex items-center justify-center shrink-0 relative">
                        {productForm.image ? (
                          <>
                            <img
                              src={productForm.image}
                              alt="Preview"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setProductForm((p) => ({ ...p, image: '' }))
                              }
                              className="absolute top-1 right-1 p-1 rounded-full bg-stone-900/80 text-white cursor-pointer"
                              title="Remove image"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </>
                        ) : (
                          <ImageIcon className="w-6 h-6 text-stone-300" />
                        )}
                      </div>
                      <div className="flex-1 w-full space-y-2">
                        <input
                          type="text"
                          value={productForm.image}
                          onChange={(e) =>
                            setProductForm((p) => ({
                              ...p,
                              image: e.target.value,
                            }))
                          }
                          placeholder="Paste image URL (https://...) or data URL"
                          className="w-full px-3 py-2 text-xs bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-stone-500"
                        />
                        <input
                          ref={fileUploadRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileUploadRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Upload from Device
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setAdminTab('products');
                      }}
                      className="px-4 py-2 rounded-full border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                    >
                      {editingProduct ? 'Save Changes' : 'Create Product'}
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 3: STORE SETTINGS */}
              {adminTab === 'settings' && (
                <form
                  onSubmit={handleSaveSettings}
                  className="max-w-2xl mx-auto space-y-5"
                >
                  <div>
                    <h3 className="text-base font-semibold text-stone-900">
                      Store Settings
                    </h3>
                    <p className="text-xs text-stone-500">
                      Changes update your header, hero, footer, page title, and
                      WhatsApp order summaries immediately.
                    </p>
                  </div>

                  {/* Live Mini Preview */}
                  <div className="p-4 rounded-2xl bg-stone-900 text-stone-100 space-y-1.5">
                    <p className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold">
                      Live Preview · {settingsForm.tagline || 'Tagline'}
                    </p>
                    <p className="text-lg font-semibold">
                      {settingsForm.name || 'Store Name'}
                    </p>
                    <p className="text-xs text-stone-300 line-clamp-2">
                      {settingsForm.description || 'Store description...'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        App / Store Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={settingsForm.name}
                        onChange={(e) =>
                          setSettingsForm((s) => ({ ...s, name: e.target.value }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Store Tagline
                      </label>
                      <input
                        type="text"
                        value={settingsForm.tagline}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            tagline: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        App / Store Description
                      </label>
                      <textarea
                        rows={3}
                        value={settingsForm.description}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            description: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Currency
                      </label>
                      <select
                        value={currencyMode}
                        onChange={(e) => setCurrencyMode(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl bg-white focus:outline-none focus:border-stone-500"
                      >
                        {CURRENCY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c === 'CUSTOM' ? 'Custom Code...' : c}
                          </option>
                        ))}
                      </select>
                      {currencyMode === 'CUSTOM' && (
                        <input
                          type="text"
                          maxLength={5}
                          placeholder="e.g., CAD, AED"
                          value={customCurrency}
                          onChange={(e) =>
                            setCustomCurrency(e.target.value.toUpperCase())
                          }
                          className="mt-2 w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                        />
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        WhatsApp Number (digits w/ country code)
                      </label>
                      <input
                        type="text"
                        value={settingsForm.whatsapp}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            whatsapp: e.target.value,
                          }))
                        }
                        placeholder="212600000000"
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        value={settingsForm.contactEmail}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            contactEmail: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        value={settingsForm.location}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            location: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                  >
                    Save Store Settings
                  </button>
                </form>
              )}

              {/* TAB 4: SECURITY (CHANGE PASSCODE) */}
              {adminTab === 'security' && (
                <div className="max-w-md mx-auto space-y-6">
                  <div>
                    <h3 className="text-base font-semibold text-stone-900 flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-amber-700" />
                      Change Admin Passcode
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      Update the passcode required to unlock Admin Mode on this
                      device.
                    </p>
                  </div>

                  <form onSubmit={handleChangePasscode} className="space-y-4">
                    {[
                      {
                        key: 'current',
                        label: 'Current Passcode',
                        placeholder: 'Enter current passcode',
                      },
                      {
                        key: 'next',
                        label: 'New Passcode (min. 4 characters)',
                        placeholder: 'Enter new passcode',
                      },
                      {
                        key: 'confirm',
                        label: 'Confirm New Passcode',
                        placeholder: 'Re-enter new passcode',
                      },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            type={secShow[field.key] ? 'text' : 'password'}
                            value={secForm[field.key]}
                            onChange={(e) => {
                              setSecForm((p) => ({
                                ...p,
                                [field.key]: e.target.value,
                              }));
                              setSecError('');
                            }}
                            placeholder={field.placeholder}
                            className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:border-stone-500"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setSecShow((p) => ({
                                ...p,
                                [field.key]: !p[field.key],
                              }))
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                          >
                            {secShow[field.key] ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}

                    {secError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {secError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                    >
                      Update Passcode
                    </button>
                  </form>

                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950 flex gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      Because this prototype stores settings in your browser's
                      localStorage without a backend server, the passcode protects
                      the UI locally on this device rather than providing full
                      server-side security.
                    </p>
                  </div>

                  {!isUsingDefaultPasscode && (
                    <div className="pt-2 border-t border-stone-200 flex items-center justify-between gap-3">
                      <span className="text-xs text-stone-500">
                        Need to restore the test passcode?
                      </span>
                      <button
                        type="button"
                        onClick={requestResetPasscode}
                        className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                      >
                        Reset Passcode to Default ({DEFAULT_ADMIN_PASSCODE})
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: BACKUP */}
              {adminTab === 'backup' && (
                <div className="max-w-lg mx-auto space-y-5">
                  <div className="p-5 rounded-2xl border border-stone-200 bg-stone-50 space-y-3">
                    <h3 className="text-sm font-semibold text-stone-900">
                      Export Store Data (JSON)
                    </h3>
                    <p className="text-xs text-stone-600">
                      Downloads your catalog and store settings as a safe JSON
                      file. Your admin passcode is intentionally excluded.
                    </p>
                    <button
                      onClick={handleExportJSON}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Store Data (JSON)
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl border border-stone-200 bg-stone-50 space-y-3">
                    <h3 className="text-sm font-semibold text-stone-900">
                      Import Store Data (JSON)
                    </h3>
                    <p className="text-xs text-stone-600">
                      Restore a previously exported backup file to update products
                      and store identity immediately.
                    </p>
                    <input
                      ref={importInputRef}
                      type="file"
                      accept="application/json"
                      onChange={handleImportJSON}
                      className="hidden"
                    />
                    <button
                      onClick={() => importInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-stone-300 text-stone-800 text-xs font-semibold hover:bg-stone-100 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Import Store Data (JSON)
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl border border-dashed border-stone-300 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-semibold text-stone-800">
                        Reset Catalog to Sample Data
                      </h4>
                      <p className="text-[11px] text-stone-500">
                        Restores the 8 default products and store settings. Custom
                        admin passcode stays intact.
                      </p>
                    </div>
                    <button
                      onClick={requestResetCatalog}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-medium text-stone-700 hover:bg-stone-100 shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TOAST NOTIFICATIONS
          ========================================== */}
      <div className="fixed bottom-4 right-4 z-[70] flex flex-col gap-2 max-w-xs w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-lg text-xs font-medium border ${
              t.type === 'error'
                ? 'bg-red-950 text-red-100 border-red-800'
                : 'bg-stone-900 text-stone-50 border-stone-800'
            }`}
          >
            {t.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            ) : (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}