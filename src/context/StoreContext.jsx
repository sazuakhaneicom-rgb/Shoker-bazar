import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  products as initialProducts,
  categories as initialCategories,
  banners as initialBanners,
  reviews as initialReviews,
  coupons as initialCoupons,
  faqs as initialFaqs,
  storeSettings as baseSettings,
} from '../data/demoData';
import { BRAND_ASSETS } from '../utils/brandAssets';
import { assetUrl } from '../utils/assetUrl';
import { subscribeCloudStore, saveCloudKey } from '../utils/cloudStore';

const normalizeProducts = (list) =>
  (list || []).map((p) => ({ ...p, images: (p.images || []).map(assetUrl) }));
const normalizeCategories = (list) =>
  (list || []).map((c) => ({ ...c, image: assetUrl(c.image) }));
const normalizeBanners = (list) =>
  (list || []).map((b) => ({ ...b, image: assetUrl(b.image) }));
const normalizeOrders = (list) =>
  (list || []).map((o) => ({
    ...o,
    items: (o.items || []).map((it) => ({ ...it, image: assetUrl(it.image) })),
  }));
const normalizeSettings = (s) => {
  if (!s || typeof s !== 'object') return initialSettings;
  const isPlaceholderPhone = !s.phone || s.phone === '01700000000';
  const isPlaceholderAddr = !s.address || s.address.includes('[আপনার ঠিকানা]');
  const pm = s.paymentMethods || {};
  return {
    ...initialSettings,
    ...s,
    phone: isPlaceholderPhone ? '01571250709' : s.phone,
    altPhone: !s.altPhone || s.altPhone === '01700000000' ? '01772570807' : s.altPhone,
    whatsapp: !s.whatsapp || s.whatsapp === '8801700000000' ? '8801571250709' : s.whatsapp,
    address: isPlaceholderAddr ? 'রংপুর, কুড়িগ্রাম, বাংলাদেশ' : s.address,
    announcementText:
      !s.announcementText || s.announcementText.includes('01700000000')
        ? 'ফ্রি ডেলিভারি ৯৯৯ টাকার উপরে অর্ডারে! কল করুন: 01571250709'
        : s.announcementText,
    paymentMethods: {
      ...initialSettings.paymentMethods,
      ...pm,
      bkashEnabled: pm.bkashEnabled ?? true,
      bkashNumber: pm.bkashNumber || '01772570807',
      nagadEnabled: pm.nagadEnabled ?? true,
      nagadNumber: pm.nagadNumber || '01772570807',
      rocketEnabled: pm.rocketEnabled ?? true,
      rocketNumber: pm.rocketNumber || '01772570807',
      bkashType: pm.bkashType || 'Send Money (Personal)',
      nagadType: pm.nagadType || 'Send Money (Personal)',
      rocketType: pm.rocketType || 'Send Money (Personal)',
    },
    paymentPage: {
      ...initialSettings.paymentPage,
      ...(s.paymentPage || {}),
    },
  };
};

const StoreContext = createContext();

const STORAGE_KEYS = {
  products: 'sb-v4-products',
  categories: 'sb-v4-categories',
  banners: 'sb-v4-banners',
  orders: 'sb-v4-orders',
  coupons: 'sb-v4-coupons',
  reviews: 'sb-v4-reviews',
  faqs: 'sb-v4-faqs',
  settings: 'sb-v4-settings',
  pages: 'sb-v4-pages',
  customPages: 'sb-v4-custom-pages',
  messages: 'sb-v4-messages',
  subscribers: 'sb-v4-subscribers',
  emailLogs: 'sb-v4-email-logs',
};

const initialSettings = {
  ...baseSettings,
  logoUrl: '',
  footerLogoUrl: '',
  faviconUrl: '',
  logoMode: 'icon-text',
  logoHeight: 'md',
  autoEmailMemo: true,
  workingHours: 'সকাল ৯টা – রাত ১০টা (প্রতিদিন)',
  showAnnouncement: true,
  footerCopyright: '© ২০২৬ Shokher-Bazar (শখের বাজার) — সর্বস্বত্ব সংরক্ষিত।',
  paymentMethods: {
    codEnabled: true,
    bkashEnabled: true,
    bkashNumber: '01772570807',
    bkashType: 'Send Money (Personal)',
    nagadEnabled: true,
    nagadNumber: '01772570807',
    nagadType: 'Send Money (Personal)',
    rocketEnabled: true,
    rocketNumber: '01772570807',
    rocketType: 'Send Money (Personal)',
  },
  paymentPage: {
    title: 'সহজ পেমেন্ট পদ্ধতি',
    subtitle: 'বিকাশ, নগদ, রকেট (Send Money) অথবা ক্যাশ অন ডেলিভারিতে নিরাপদে পেমেন্ট করুন',
    notice: 'পেমেন্ট সম্পন্ন করার পর আপনার ট্রানজেকশন আইডি (TrxID) চেকআউটে দিন অথবা আমাদের হোয়াটসঅ্যাপে স্ক্রিনশট পাঠিয়ে দিন।',
    steps: [
      'আপনার পছন্দের মোবাইল ব্যাংকিং (বিকাশ / নগদ / রকেট) বেছে নিন',
      'প্রদত্ত পার্সোনাল নম্বরে Send Money করুন',
      'চেকআউটে TrxID দিন অথবা হোয়াটসঅ্যাপে কনফার্ম করুন',
    ],
    supportNote: 'পেমেন্ট সংক্রান্ত যেকোনো সহায়তার জন্য কল বা হোয়াটসঅ্যাপ করুন',
  },
  promoBanner: {
    badge: 'WELCOME10 • EID20 কুপন কোড',
    title: 'প্রথম অর্ডারে বিশেষ ১০% ছাড় উপভোগ করুন!',
    subtitle: 'চেকআউটের সময় WELCOME10 কোড ব্যবহার করে সাথে সাথে ডিসকাউন্ট পান।',
    ctaText: 'অফার নিন',
    ctaLink: '/shop',
  },
  trustHighlights: [
    { title: 'দ্রুত ডেলিভারি', desc: 'সারা দেশে ১-৫ দিনে ডেলিভারি' },
    { title: '১০০% অরিজিনাল', desc: 'মানসম্মত ও যাচাইকৃত পণ্য' },
    { title: 'সহজ রিটার্ন', desc: '৭ দিনের মধ্যে এক্সচেঞ্জ সুবিধা' },
    { title: 'সাপোর্ট টিম', desc: 'সকাল ৯টা - রাত ১০টা কল করুন' },
  ],
};

const normalizedInitialBanners = initialBanners.map((b, idx) => ({
  ...b,
  active: true,
  hasOverlayText: b.id === 6,
  badge: b.id === 6 ? 'উৎসব কালেকশন ২০২৬' : '',
  headline: b.id === 6 ? 'শখের বাজারের প্রিমিয়াম পাঞ্জাবি ও জামদানি কালেকশন' : b.title,
  subtitle: b.id === 6 ? '৯৯৯ টাকার উপরে অর্ডারে সারা দেশে ফ্রি ডেলিভারি ও ক্যাশ অন ডেলিভারি।' : '',
  ctaText: b.id === 6 ? 'এখনই শপিং করুন' : '',
  order: idx + 1,
}));

const initialPages = {
  about: {
    badge: 'About Shokher-Bazar',
    title: 'আমাদের সম্পর্কে — শখের বাজার',
    intro:
      'শখের বাজার (Shokher-Bazar) হলো বাংলাদেশের একটি বিশ্বস্ত অনলাইন শপিং প্ল্যাটফর্ম, যেখানে আপনি পাচ্ছেন মানসম্মত ফ্যাশন, ইলেকট্রনিক্স, গৃহস্থালী ও লাইফস্টাইল পণ্য সেরা দামে।',
    cards: [
      {
        title: '১০০% আসল ও মানসম্মত পণ্য',
        desc: 'আমরা প্রতিটি পণ্য যাচাই করে গ্রাহকের হাতে পৌঁছে দিই যাতে মান নিয়ে কোনো দুশ্চিন্তা না থাকে।',
      },
      {
        title: 'সারা দেশে দ্রুত ডেলিভারি',
        desc: 'ঢাকার ভিতরে ১-২ দিন এবং ঢাকার বাইরে ৩-৫ কার্যদিবসের মধ্যে নিরাপদ হোম ডেলিভারি।',
      },
      {
        title: 'সাশ্রয়ী মূল্য ও নিয়মিত অফার',
        desc: 'উৎসব ও বিশেষ দিনে পাচ্ছেন আকর্ষণীয় ছাড় এবং কুপন কোডের সুবিধা।',
      },
      {
        title: 'গ্রাহক সন্তুষ্টিই আমাদের লক্ষ্য',
        desc: 'যেকোনো সমস্যায় আমাদের কাস্টমার কেয়ার টিম সর্বদা আপনার পাশে রয়েছে।',
      },
    ],
    ctaTitle: 'আজই আপনার পছন্দের পণ্য অর্ডার করুন',
    ctaSubtitle: 'সারা দেশে ক্যাশ অন ডেলিভারি সুবিধায় নিশ্চিন্তে শপিং করুন।',
    ctaButtonText: 'শপিং শুরু করুন',
  },
  contact: {
    title: 'যোগাযোগ করুন',
    subtitle: 'যেকোনো প্রশ্ন, অর্ডার সহায়তা বা পরামর্শের জন্য আমাদের সাথে যোগাযোগ করুন',
    formTitle: 'সরাসরি মেসেজ পাঠান',
  },
  privacy: {
    title: 'প্রাইভেসি পলিসি (Privacy Policy)',
    sections: [
      {
        heading: 'তথ্য সংগ্রহ ও ব্যবহার',
        body: 'অর্ডার প্রক্রিয়াকরণ এবং ডেলিভারি নিশ্চিত করতে আমরা আপনার নাম, মোবাইল নম্বর, ইমেইল এবং ডেলিভারি ঠিকানা সংগ্রহ করি। আপনার ব্যক্তিগত তথ্য সম্পূর্ণ নিরাপদ রাখা হয় এবং কোনো তৃতীয় পক্ষের সাথে বিক্রি করা হয় না।',
      },
      {
        heading: 'ডেটা সুরক্ষা',
        body: 'আপনার অর্ডার ইতিহাস এবং অ্যাকাউন্ট তথ্য সুরক্ষিত রাখতে আধুনিক সিকিউরিটি ব্যবস্থা ব্যবহার করা হয়।',
      },
    ],
  },
  return: {
    title: 'রিটার্ন ও এক্সচেঞ্জ পলিসি (Return Policy)',
    sections: [
      {
        heading: 'রিটার্ন সময়সীমা',
        body: 'পণ্য ডেলিভারি পাওয়ার ৩ দিনের মধ্যে রিটার্ন বা এক্সচেঞ্জের জন্য আবেদন করতে পারবেন। পণ্যটি অবশ্যই অব্যবহৃত, অক্ষত ও মূল প্যাকেজিংয়ে থাকতে হবে।',
      },
      {
        heading: 'ত্রুটিপূর্ণ পণ্য',
        body: 'ডেলিভারির সময় পণ্য ভাঙা, ক্ষতিগ্রস্ত বা ভুল পণ্য পেলে ডেলিভারি ম্যানের সামনেই চেক করে রিটার্ন করতে পারবেন। এক্ষেত্রে কোনো অতিরিক্ত চার্জ লাগবে না।',
      },
    ],
  },
  shipping: {
    title: 'ডেলিভারি ও শিপিং পলিসি (Shipping Policy)',
    sections: [
      {
        heading: 'ডেলিভারি চার্জ',
        body: 'ঢাকার ভিতরে ডেলিভারি চার্জ ৬০ টাকা এবং ঢাকার বাইরে ১২০ টাকা। ৯৯৯ টাকা বা তার বেশি অর্ডারে সারা দেশে ফ্রি ডেলিভারি প্রযোজ্য।',
      },
      {
        heading: 'ডেলিভারি সময়',
        body: 'সাধারণত ঢাকার ভিতরে ১-২ কার্যদিবস এবং ঢাকার বাইরে ৩-৫ কার্যদিবসের মধ্যে হোম ডেলিভারি সম্পন্ন হয়।',
      },
    ],
  },
  terms: {
    title: 'শর্তাবলী (Terms & Conditions)',
    sections: [
      {
        heading: 'অর্ডার ও মূল্য নির্ধারণ',
        body: 'ওয়েবসাইটে প্রদর্শিত সকল পণ্যের মূল্য বাংলাদেশী টাকায় (৳) নির্ধারিত। যেকোনো সময় প্রোডাক্টের দাম ও অফার পরিবর্তন করার অধিকার Shokher-Bazar সংরক্ষণ করে।',
      },
      {
        heading: 'অর্ডার বাতিল',
        body: 'ভুয়া তথ্য বা অসম্পূর্ণ ঠিকানার কারণে অর্ডার বাতিল হতে পারে। আমাদের টিম অর্ডার কনফার্ম করার আগে ফোনে যোগাযোগ করতে পারে।',
      },
    ],
  },
};

const initialCustomPages = [
  {
    id: 'cp-wholesale',
    title: 'পাইকারি অর্ডার (Wholesale)',
    slug: 'wholesale',
    subtitle: 'ব্যবসা বা প্রতিষ্ঠানের জন্য পাইকারি দামে পণ্য নিন',
    content:
      'আপনি যদি শখের বাজার থেকে পাইকারি মূল্যে পণ্য নিতে চান, তাহলে ন্যূনতম ১০ পিস অর্ডারে বিশেষ পাইকারি ডিসকাউন্ট পাবেন। বিস্তারিত জানতে আমাদের কাস্টমার কেয়ার নম্বরে কল করুন অথবা যোগাযোগ পেজ থেকে মেসেজ পাঠান।',
    placement: 'care', // 'care' | 'info' | 'none'
    showInHeader: false,
    published: true,
    updatedAt: new Date().toISOString(),
  },
];

const defaultOrders = [
  {
    id: 'SB-20261001',
    customerName: 'রহিম আহমেদ',
    phone: '01700000000',
    email: 'demo@gmail.com',
    address: 'বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা',
    shippingArea: 'insideDhaka',
    shippingCharge: 60,
    paymentMethod: 'cod',
    paymentStatus: 'unpaid',
    status: 'shipped',
    items: [
      {
        productId: 'p001',
        name: 'প্রিমিয়াম কটন পাঞ্জাবি — সাদা এমব্রয়ডারি',
        price: 1250,
        quantity: 1,
        selectedVariants: { size: 'L', color: 'white' },
        variantText: 'সাইজ: L, রঙ: সাদা',
        image: '/images/products/p001.jpg',
      },
    ],
    subtotal: 1250,
    discount: 0,
    total: 1250,
    notes: 'বিকাল ৫টার পর কল করবেন',
    cancelReason: '',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'SB-20261002',
    customerName: 'নুসরাত জাহান',
    phone: '01700000000',
    email: 'demo@gmail.com',
    address: 'আগ্রাবাদ, চট্টগ্রাম',
    shippingArea: 'outsideDhaka',
    shippingCharge: 120,
    paymentMethod: 'cod',
    paymentStatus: 'unpaid',
    status: 'pending',
    items: [
      {
        productId: 'p005',
        name: 'চেরি খিমার সেট — CKS103',
        price: 1350,
        quantity: 1,
        selectedVariants: { color: 'maroon' },
        variantText: 'রঙ: মেরুন',
        image: '/images/products/khimar-1.jpg',
      },
    ],
    subtotal: 1350,
    discount: 135,
    couponCode: 'WELCOME10',
    total: 1215,
    notes: '',
    cancelReason: '',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

const initialMessages = [
  {
    id: 'msg-1',
    name: 'তানজিম করিম',
    phone: '01700000000',
    email: 'demo@gmail.com',
    message: 'আমার অর্ডার SB-20261001 কবে নাগাদ হাতে পাবো?',
    read: false,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
];

const loadFromStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
};

function useSyncedState(key, fallback, normalizer) {
  const [state, setState] = useState(() => {
    const loaded = loadFromStorage(STORAGE_KEYS[key], fallback);
    return normalizer ? normalizer(loaded) : loaded;
  });
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => saveToStorage(STORAGE_KEYS[key], state), [key, state]);

  const setAndSync = useCallback(
    (updater) => {
      const next = typeof updater === 'function' ? updater(stateRef.current) : updater;
      const normalized = normalizer ? normalizer(next) : next;
      stateRef.current = normalized;
      setState(normalized);
      saveCloudKey(key, normalized);
    },
    [key, normalizer]
  );

  const applyRemote = useCallback(
    (remoteValue) => {
      if (remoteValue === undefined) return;
      const normalized = normalizer ? normalizer(remoteValue) : remoteValue;
      stateRef.current = normalized;
      setState(normalized);
    },
    [normalizer]
  );

  return [state, setAndSync, applyRemote];
}

export function StoreProvider({ children }) {
  const [products, setProducts, applyProducts] = useSyncedState('products', initialProducts, normalizeProducts);
  const [categories, setCategories, applyCategories] = useSyncedState('categories', initialCategories, normalizeCategories);
  const [banners, setBanners, applyBanners] = useSyncedState('banners', normalizedInitialBanners, normalizeBanners);
  const [orders, setOrders, applyOrders] = useSyncedState('orders', defaultOrders, normalizeOrders);
  const [coupons, setCoupons, applyCoupons] = useSyncedState('coupons', initialCoupons);
  const [reviews, setReviews, applyReviews] = useSyncedState('reviews', initialReviews);
  const [faqs, setFaqs, applyFaqs] = useSyncedState('faqs', initialFaqs);
  const [settings, setSettings, applySettings] = useSyncedState('settings', initialSettings, normalizeSettings);
  const [pages, setPages, applyPages] = useSyncedState('pages', initialPages);
  const [customPages, setCustomPages, applyCustomPages] = useSyncedState('customPages', initialCustomPages);
  const [messages, setMessages, applyMessages] = useSyncedState('messages', initialMessages);
  const [subscribers, setSubscribers, applySubscribers] = useSyncedState('subscribers', []);
  const [emailLogs, setEmailLogs, applyEmailLogs] = useSyncedState('emailLogs', []);

  // Real-time Firestore listener so Super Admin edits appear for all public visitors
  useEffect(() => {
    const handlers = {
      products: applyProducts,
      categories: applyCategories,
      banners: applyBanners,
      orders: applyOrders,
      coupons: applyCoupons,
      reviews: applyReviews,
      faqs: applyFaqs,
      settings: applySettings,
      pages: applyPages,
      customPages: applyCustomPages,
      messages: applyMessages,
      subscribers: applySubscribers,
      emailLogs: applyEmailLogs,
    };
    return subscribeCloudStore((key, value) => {
      handlers[key]?.(value);
    });
  }, [
    applyProducts,
    applyCategories,
    applyBanners,
    applyOrders,
    applyCoupons,
    applyReviews,
    applyFaqs,
    applySettings,
    applyPages,
    applyCustomPages,
    applyMessages,
    applySubscribers,
    applyEmailLogs,
  ]);

  // Live Browser Title & Favicon sync
  useEffect(() => {
    if (settings.name || settings.nameEn) {
      document.title = `${settings.name || 'শখের বাজার'} — ${settings.nameEn || 'Shokher-Bazar'}`;
    }
    const iconHref = settings.faviconUrl || BRAND_ASSETS.favicon;
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = iconHref;
  }, [settings.name, settings.nameEn, settings.faviconUrl]);

  // === Settings ===
  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  // === Orders & Auto Digital Email Memo ===
  const sendEmailMemo = (order) => {
    if (!order) return null;
    const sentAt = new Date().toISOString();
    const invoiceNo = order.invoiceNo || `INV-${String(order.id).replace('SB-', '')}`;
    const logEntry = {
      id: `mail-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      orderId: order.id,
      invoiceNo,
      to: order.email || 'demo@gmail.com',
      customerName: order.customerName,
      total: order.total,
      status: order.status,
      subject: `অর্ডার কনফার্মেশন ও ডিজিটাল ইনভয়েস #${order.id} (${invoiceNo})`,
      sentAt,
    };
    setEmailLogs((prev) => [logEntry, ...prev]);
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, memoSentAt: sentAt, invoiceNo } : o))
    );
    return logEntry;
  };

  const placeOrder = (orderInput) => {
    const numId = Math.floor(20261003 + Math.random() * 899999);
    const orderId = `SB-${numId}`;
    const invoiceNo = `INV-${numId}`;
    const now = new Date().toISOString();
    const newOrder = {
      id: orderId,
      invoiceNo,
      paymentStatus: 'unpaid',
      cancelReason: '',
      memoSentAt: settings.autoEmailMemo !== false ? now : null,
      ...orderInput,
      status: orderInput.status || 'pending',
      createdAt: now,
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (settings.autoEmailMemo !== false) {
      setEmailLogs((prev) => [
        {
          id: `mail-${Date.now()}`,
          orderId,
          invoiceNo,
          to: newOrder.email || 'demo@gmail.com',
          customerName: newOrder.customerName,
          total: newOrder.total,
          status: newOrder.status,
          subject: `অর্ডার কনফার্মেশন ও ডিজিটাল ইনভয়েস #${orderId} (${invoiceNo})`,
          sentAt: now,
        },
        ...prev,
      ]);
    }
    return newOrder;
  };

  const getOrderById = (orderId) => {
    if (!orderId) return null;
    const cleanId = orderId.trim().toUpperCase().replace(/^#/, '');
    return orders.find((o) => o.id.toUpperCase() === cleanId) || null;
  };

  const updateOrderStatus = (orderId, status, cancelReason = '') => {
    const sentAt = new Date().toISOString();
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const updated = {
          ...o,
          status,
          ...(status === 'cancelled' && cancelReason ? { cancelReason } : {}),
          ...(status === 'confirmed' && settings.autoEmailMemo !== false
            ? { memoSentAt: sentAt }
            : {}),
        };
        if (status === 'confirmed' && settings.autoEmailMemo !== false) {
          setEmailLogs((logs) => [
            {
              id: `mail-${Date.now()}`,
              orderId: o.id,
              invoiceNo: o.invoiceNo || `INV-${String(o.id).replace('SB-', '')}`,
              to: o.email || 'demo@gmail.com',
              customerName: o.customerName,
              total: o.total,
              status: 'confirmed',
              subject: `অর্ডার কনফার্মড! আপনার ডিজিটাল মেমো #${o.id}`,
              sentAt,
            },
            ...logs,
          ]);
        }
        return updated;
      })
    );
  };

  const updateOrder = (orderId, updates) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, ...updates } : o)));
  };

  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  // === Products ===
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `p${Date.now()}`,
      rating: productData.rating || 4.8,
      reviewCount: productData.reviewCount || 0,
      soldCount: productData.soldCount || 0,
      variants: productData.variants || [],
      features: productData.features || [],
      tags: productData.tags || ['new-arrival'],
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (productId, updates) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, ...updates } : p)));
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  // === Categories ===
  const addCategory = (catData) => {
    const slug =
      catData.slug ||
      catData.nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') ||
      `cat-${Date.now()}`;
    const newCat = {
      ...catData,
      id: slug,
      slug,
      productCount: Number(catData.productCount) || 0,
    };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = (catId, updates) => {
    setCategories((prev) => prev.map((c) => (c.id === catId ? { ...c, ...updates } : c)));
  };

  const deleteCategory = (catId) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
  };

  // === Banners / Posters ===
  const addBanner = (bannerData) => {
    const newBanner = {
      ...bannerData,
      id: Date.now(),
      active: bannerData.active !== false,
    };
    setBanners((prev) => [...prev, newBanner]);
    return newBanner;
  };

  const updateBanner = (bannerId, updates) => {
    setBanners((prev) => prev.map((b) => (b.id === bannerId ? { ...b, ...updates } : b)));
  };

  const deleteBanner = (bannerId) => {
    setBanners((prev) => prev.filter((b) => b.id !== bannerId));
  };

  // === Coupons ===
  const addCoupon = (couponData) => {
    const cleanCode = couponData.code.trim().toUpperCase();
    setCoupons((prev) => [
      { ...couponData, code: cleanCode, active: couponData.active !== false },
      ...prev.filter((c) => c.code !== cleanCode),
    ]);
  };

  const updateCoupon = (code, updates) => {
    setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, ...updates } : c)));
  };

  const deleteCoupon = (code) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const validateCouponCode = (code, orderTotal) => {
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.active);
    if (!coupon) return { valid: false, message: 'কুপন কোড সঠিক নয় বা মেয়াদ শেষ হয়েছে' };
    if (orderTotal < Number(coupon.minOrder || 0)) {
      return {
        valid: false,
        message: `কমপক্ষে ৳${coupon.minOrder} টাকার অর্ডারে এই কুপন প্রযোজ্য`,
      };
    }

    let discountAmount = 0;
    if (coupon.type === 'percentage') {
      discountAmount = Math.min(
        Math.round((orderTotal * Number(coupon.discount)) / 100),
        Number(coupon.maxDiscount || 99999)
      );
    } else {
      discountAmount = Number(coupon.discount);
    }

    return { valid: true, discount: discountAmount, message: `৳${discountAmount} টাকা ছাড় পেয়েছেন!` };
  };

  // === CMS Built-in & Custom Pages ===
  const updateBuiltInPage = (pageKey, pageData) => {
    setPages((prev) => ({ ...prev, [pageKey]: pageData }));
  };

  const addCustomPage = (pageData) => {
    const cleanSlug =
      pageData.slug
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/(^-|-$)/g, '') || `page-${Date.now()}`;
    const newPage = {
      ...pageData,
      id: `cp-${Date.now()}`,
      slug: cleanSlug,
      published: pageData.published !== false,
      updatedAt: new Date().toISOString(),
    };
    setCustomPages((prev) => [...prev, newPage]);
    return newPage;
  };

  const updateCustomPage = (id, updates) => {
    setCustomPages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p))
    );
  };

  const deleteCustomPage = (id) => {
    setCustomPages((prev) => prev.filter((p) => p.id !== id));
  };

  // === FAQs ===
  const addFaq = (faqData) => {
    setFaqs((prev) => [...prev, faqData]);
  };

  const updateFaq = (index, faqData) => {
    setFaqs((prev) => prev.map((f, i) => (i === index ? faqData : f)));
  };

  const deleteFaq = (index) => {
    setFaqs((prev) => prev.filter((_, i) => i !== index));
  };

  // === Reviews ===
  const addReview = (productId, reviewData) => {
    const newReview = {
      id: `r${Date.now()}`,
      productId,
      userName: reviewData.userName,
      rating: Number(reviewData.rating),
      comment: reviewData.comment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };
    setReviews((prev) => [newReview, ...prev]);
    return newReview;
  };

  const deleteReview = (reviewId) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  const getReviewsForProduct = (productId) => reviews.filter((r) => r.productId === productId);

  // === Messages & Subscribers ===
  const addMessage = (msgData) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      ...msgData,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [newMsg, ...prev]);
    return newMsg;
  };

  const markMessageRead = (msgId, read = true) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, read } : m)));
  };

  const deleteMessage = (msgId) => {
    setMessages((prev) => prev.filter((m) => m.id !== msgId));
  };

  const addSubscriber = (email) => {
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    setSubscribers((prev) => {
      if (prev.some((s) => s.email === clean)) return prev;
      return [{ id: `sub-${Date.now()}`, email: clean, createdAt: new Date().toISOString() }, ...prev];
    });
  };

  const deleteSubscriber = (id) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
  };

  // === Reset Demo Data ===
  const resetDemoData = () => {
    setProducts(normalizeProducts(initialProducts));
    setCategories(normalizeCategories(initialCategories));
    setBanners(normalizeBanners(normalizedInitialBanners));
    setOrders(normalizeOrders(defaultOrders));
    setCoupons(initialCoupons);
    setReviews(initialReviews);
    setFaqs(initialFaqs);
    setSettings(initialSettings);
    setPages(initialPages);
    setCustomPages(initialCustomPages);
    setMessages(initialMessages);
    setSubscribers([]);
    setEmailLogs([]);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        banners,
        coupons,
        orders,
        reviews,
        faqs,
        settings,
        pages,
        customPages,
        messages,
        subscribers,
        emailLogs,
        updateSettings,
        placeOrder,
        getOrderById,
        updateOrderStatus,
        updateOrder,
        deleteOrder,
        sendEmailMemo,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        addBanner,
        updateBanner,
        deleteBanner,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        validateCouponCode,
        updateBuiltInPage,
        addCustomPage,
        updateCustomPage,
        deleteCustomPage,
        addFaq,
        updateFaq,
        deleteFaq,
        addReview,
        deleteReview,
        getReviewsForProduct,
        addMessage,
        markMessageRead,
        deleteMessage,
        addSubscriber,
        deleteSubscriber,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
