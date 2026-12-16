/* ==========================================================================
   Raigon Arts Management System - Lulu Mall Store Reports Storage Layer
   ========================================================================== */

const STORAGE_KEYS = {
  STORES: 'raigon_lulu_store_reports',
  AUTH: 'raigon_arts_auth',
  LOGO: 'raigon_arts_brand_logo'
};

const INITIAL_STORE_REPORTS = [
  {
    id: 'LU-1001',
    storeName: 'Lulu Trivandrum',
    storeCode: 'LULU-TVM-01',
    managerName: 'Arjun Menon',
    phone: '7902261255',
    altPhone: '9447123456',
    address: 'Akkulam, NH Bypass, Ground Floor Art Zone',
    city: 'Trivandrum',
    pincode: '695029',
    frameConfigMode: 'same',
    frameSize: '12 × 18 inch',
    unit: 'inch',
    frameType: 'Wooden Frame',
    material: 'Teak Wood Moulding',
    color: 'Walnut Brown',
    orientation: 'Landscape',
    stockSupplied: 20,
    soldQty: 8,
    balanceStock: 12,
    totalAmount: 16000,
    advancePaid: 12000,
    balanceAmount: 4000,
    paymentStatus: 'Partial',
    stockStatus: 'In Stock',
    reportDate: 'Dec 15, 2026',
    restockDate: '2026-12-22',
    notes: 'Weekly sales report received from Lulu Trivandrum counter. 12 frames balance available.'
  },
  {
    id: 'LU-1002',
    storeName: 'Lulu Kochi',
    storeCode: 'LULU-COK-01',
    managerName: 'Fathima Nazrin',
    phone: '7902261255',
    altPhone: '9847112233',
    address: 'Edappally Junction, Level 2 Home Decor Wing',
    city: 'Kochi',
    pincode: '682024',
    frameConfigMode: 'same',
    frameSize: '16 × 20 inch',
    unit: 'inch',
    frameType: 'Premium Frame',
    material: 'Gold Filigree Resin',
    color: 'Antique Gold',
    orientation: 'Portrait',
    stockSupplied: 30,
    soldQty: 22,
    balanceStock: 8,
    totalAmount: 44000,
    advancePaid: 44000,
    balanceAmount: 0,
    paymentStatus: 'Paid',
    stockStatus: 'In Stock',
    reportDate: 'Dec 14, 2026',
    restockDate: '2026-12-20',
    notes: 'High demand on Antique Gold series. Full settlement received.'
  },
  {
    id: 'LU-1003',
    storeName: 'Lulu Kottayam',
    storeCode: 'LULU-KTM-01',
    managerName: 'Deepak Varma',
    phone: '7902261255',
    altPhone: '',
    address: 'Kanjikuzhy, MC Road, First Floor Kiosk',
    city: 'Kottayam',
    pincode: '686004',
    frameConfigMode: 'same',
    frameSize: '8 × 12 inch',
    unit: 'inch',
    frameType: 'Classic Frame',
    material: 'Matte Black Aluminum',
    color: 'Sleek Black',
    orientation: 'Portrait',
    stockSupplied: 25,
    soldQty: 21,
    balanceStock: 4,
    totalAmount: 25200,
    advancePaid: 18000,
    balanceAmount: 7200,
    paymentStatus: 'Partial',
    stockStatus: 'Low Stock',
    reportDate: 'Dec 13, 2026',
    restockDate: '2026-12-18',
    notes: 'Only 4 units balance left at Lulu Kottayam. Dispatch next batch soon.'
  },
  {
    id: 'LU-1004',
    storeName: 'Lulu Kozhikode',
    storeCode: 'LULU-CCJ-01',
    managerName: 'Ananya Nair',
    phone: '7902261255',
    altPhone: '',
    address: 'Mankavu, Mavoor Road Bypass, Atrium Stall',
    city: 'Kozhikode',
    pincode: '673007',
    frameConfigMode: 'same',
    frameSize: '20 × 30 inch',
    unit: 'inch',
    frameType: 'Canvas Float',
    material: 'Natural Oak Float Wood',
    color: 'Natural Wood',
    orientation: 'Landscape',
    stockSupplied: 18,
    soldQty: 15,
    balanceStock: 3,
    totalAmount: 37500,
    advancePaid: 37500,
    balanceAmount: 0,
    paymentStatus: 'Paid',
    stockStatus: 'Low Stock',
    reportDate: 'Dec 12, 2026',
    restockDate: '2026-12-17',
    notes: 'Strong weekend sales in Kozhikode. 3 frames balance remaining.'
  },
  {
    id: 'LU-1005',
    storeName: 'Lulu Trivandrum',
    storeCode: 'LULU-TVM-02',
    managerName: 'Arjun Menon',
    phone: '7902261255',
    altPhone: '',
    address: 'Akkulam, NH Bypass, Level 1 Gallery Counter',
    city: 'Trivandrum',
    pincode: '695029',
    frameConfigMode: 'same',
    frameSize: '8 × 10 inch',
    unit: 'inch',
    frameType: 'Box Frame',
    material: 'Acrylic Deep Shadow Box',
    color: 'White Satin',
    orientation: 'Square',
    stockSupplied: 15,
    soldQty: 15,
    balanceStock: 0,
    totalAmount: 18000,
    advancePaid: 10000,
    balanceAmount: 8000,
    paymentStatus: 'Partial',
    stockStatus: 'Restock Needed',
    reportDate: 'Dec 10, 2026',
    restockDate: '2026-12-16',
    notes: 'All 15 shadow box frames sold out. Balance is 0 — urgent restock needed.'
  },
  {
    id: 'LU-1006',
    storeName: 'Lulu Kochi',
    storeCode: 'LULU-COK-02',
    managerName: 'Fathima Nazrin',
    phone: '7902261255',
    altPhone: '',
    address: 'Edappally Junction, Gift & Art Pavilion',
    city: 'Kochi',
    pincode: '682024',
    frameConfigMode: 'same',
    frameSize: '12 × 18 inch',
    unit: 'inch',
    frameType: 'Wooden Frame',
    material: 'Teak Wood Moulding',
    color: 'Walnut Brown',
    orientation: 'Landscape',
    stockSupplied: 24,
    soldQty: 12,
    balanceStock: 12,
    totalAmount: 21600,
    advancePaid: 21600,
    balanceAmount: 0,
    paymentStatus: 'Paid',
    stockStatus: 'In Stock',
    reportDate: 'Dec 09, 2026',
    restockDate: '2026-12-24',
    notes: 'Half batch sold, 12 frames balance in store inventory.'
  }
];

class StorageManager {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(STORAGE_KEYS.STORES)) {
      localStorage.setItem(STORAGE_KEYS.STORES, JSON.stringify(INITIAL_STORE_REPORTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.AUTH)) {
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ isLoggedIn: false, user: 'Admin' }));
    }
  }

  // --- Image Compression Utility ---
  compressImageDataUrl(dataUrl, maxDimension = 1000, quality = 0.75) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
        return resolve(dataUrl);
      }

      if (dataUrl.length < 200000) {
        return resolve(dataUrl);
      }

      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };
      img.onerror = () => {
        resolve(dataUrl);
      };
      img.src = dataUrl;
    });
  }

  // --- Store Reports CRUD ---
  getStoreReports() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.STORES)) || [];
    } catch (e) {
      console.error('Error loading store reports from localStorage', e);
      return INITIAL_STORE_REPORTS;
    }
  }

  saveStoreReport(reportData) {
    const reports = this.getStoreReports();
    const existingIndex = reports.findIndex(r => r.id === reportData.id);

    if (existingIndex >= 0) {
      reports[existingIndex] = { ...reports[existingIndex], ...reportData };
    } else {
      if (!reportData.id) {
        const lastIdNum = reports.reduce((max, r) => {
          const num = parseInt(String(r.id || '').replace('LU-', ''), 10);
          return !isNaN(num) && num > max ? num : max;
        }, 1000);
        reportData.id = `LU-${lastIdNum + 1}`;
      }
      reports.unshift(reportData);
    }

    try {
      localStorage.setItem(STORAGE_KEYS.STORES, JSON.stringify(reports));
    } catch (e) {
      console.error('LocalStorage save failed:', e);
    }
    return reportData;
  }

  deleteStoreReport(id) {
    const reports = this.getStoreReports().filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.STORES, JSON.stringify(reports));
    return true;
  }

  deleteStoreByName(storeName) {
    const reports = this.getStoreReports().filter(r => r.storeName !== storeName);
    localStorage.setItem(STORAGE_KEYS.STORES, JSON.stringify(reports));
    return true;
  }

  // --- Store Summaries & Dashboard Analytics ---
  getStoreLogo(storeName) {
    const reports = this.getStoreReports();
    const match = reports.find(r => r.storeName === storeName && r.storeLogo);
    return match ? match.storeLogo : 'assets/images/lulu_logo.png';
  }

  getStoreSummaries() {
    const reports = this.getStoreReports();
    const map = new Map();

    // Ensure key Kerala Lulu Malls appear consistently first if present
    const preferredOrder = ['Lulu Trivandrum', 'Lulu Kottayam', 'Lulu Kochi', 'Lulu Kozhikode'];
    preferredOrder.forEach(name => {
      map.set(name, {
        storeName: name,
        city: name.replace('Lulu ', ''),
        storeLogo: 'assets/images/lulu_logo.png',
        totalStock: 0,
        totalSold: 0,
        totalBalance: 0,
        totalSales: 0,
        reportCount: 0
      });
    });

    reports.forEach(r => {
      const key = (r.storeName || 'Other Lulu Store').trim();
      if (!map.has(key)) {
        map.set(key, {
          storeName: key,
          city: r.city || key.replace(/^Lulu\s+/i, ''),
          storeLogo: r.storeLogo || 'assets/images/lulu_logo.png',
          totalStock: 0,
          totalSold: 0,
          totalBalance: 0,
          totalSales: 0,
          reportCount: 0
        });
      }
      const entry = map.get(key);
      entry.totalStock += Number(r.stockSupplied) || 0;
      entry.totalSold += Number(r.soldQty) || 0;
      entry.totalBalance += Number(r.balanceStock) || 0;
      entry.totalSales += Number(r.totalAmount) || 0;
      entry.reportCount += 1;
      if (r.city) entry.city = r.city;
      if (r.storeLogo && r.storeLogo !== 'assets/images/lulu_logo.png') {
        entry.storeLogo = r.storeLogo;
      }
    });

    return Array.from(map.values()).filter(s => s.reportCount > 0);
  }

  getDashboardStats() {
    const reports = this.getStoreReports();
    const storeSummaries = this.getStoreSummaries();
    const totalReports = reports.length;
    const totalStock = reports.reduce((sum, r) => sum + (Number(r.stockSupplied) || 0), 0);
    const totalSold = reports.reduce((sum, r) => sum + (Number(r.soldQty) || 0), 0);
    const totalBalance = reports.reduce((sum, r) => sum + (Number(r.balanceStock) || 0), 0);
    const totalRevenue = reports.reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0);
    const lowStockCount = reports.filter(r => r.stockStatus === 'Low Stock' || r.stockStatus === 'Restock Needed' || (Number(r.balanceStock) || 0) <= 5).length;

    return {
      totalReports,
      totalStock,
      totalSold,
      totalBalance,
      totalRevenue,
      lowStockCount,
      storeSummaries
    };
  }

  getStoreDetailInsights(storeName) {
    const reports = this.getStoreReports().filter(r => r.storeName === storeName);
    const totalStock = reports.reduce((s, r) => s + (Number(r.stockSupplied) || 0), 0);
    const totalSold = reports.reduce((s, r) => s + (Number(r.soldQty) || 0), 0);
    const totalBalance = reports.reduce((s, r) => s + (Number(r.balanceStock) || 0), 0);
    const totalSales = reports.reduce((s, r) => s + (Number(r.totalAmount) || 0), 0);
    const totalPending = reports.reduce((s, r) => s + (Number(r.balanceAmount) || 0), 0);
    const sellPct = totalStock > 0 ? Math.min(100, Math.round((totalSold / totalStock) * 100)) : 0;

    const defaultProducts = {
      'Lulu Trivandrum': [
        { code: '2011873', name: 'HW P/Frame Raigonart K/Mat 20*30', sentQty: 20, soldQty: 17, rate: 991.50 },
        { code: '2428215', name: 'HW P/Frame Raigonart 12*24 KCR', sentQty: 10, soldQty: 10, rate: 760.00 },
        { code: '1912352', name: 'HW P/Frame Raigonart 20 X 30', sentQty: 12, soldQty: 8, rate: 1541.00 },
        { code: '2865448', name: 'HWP/FrameRaigon18*12Leather', sentQty: 18, soldQty: 9, rate: 949.55 },
        { code: '1912355', name: 'HW P/Frame RJ 12 X 24', sentQty: 15, soldQty: 4, rate: 828.03 }
      ],
      'Lulu Kottayam': [
        { code: '1912355', name: 'HW P/Frame RJ 12 X 24', sentQty: 12, soldQty: 11, rate: 828.03 },
        { code: '2865448', name: 'HWP/FrameRaigon18*12Leather', sentQty: 8, soldQty: 7, rate: 949.55 },
        { code: '2011873', name: 'HW P/Frame Raigonart K/Mat 20*30', sentQty: 6, soldQty: 4, rate: 991.50 },
        { code: '2428215', name: 'HW P/Frame Raigonart 12*24 KCR', sentQty: 5, soldQty: 2, rate: 760.00 }
      ],
      'Lulu Kochi': [
        { code: '1912352', name: 'HW P/Frame Raigonart 20 X 30', sentQty: 20, soldQty: 16, rate: 1541.00 },
        { code: '2011873', name: 'HW P/Frame Raigonart K/Mat 20*30', sentQty: 18, soldQty: 14, rate: 991.50 },
        { code: '1912355', name: 'HW P/Frame RJ 12 X 24', sentQty: 12, soldQty: 7, rate: 828.03 },
        { code: '2865448', name: 'HWP/FrameRaigon18*12Leather', sentQty: 16, soldQty: 5, rate: 949.55 }
      ],
      'Lulu Kozhikode': [
        { code: '2865448', name: 'HWP/FrameRaigon18*12Leather', sentQty: 10, soldQty: 9, rate: 949.55 },
        { code: '2011873', name: 'HW P/Frame Raigonart K/Mat 20*30', sentQty: 5, soldQty: 4, rate: 991.50 },
        { code: '2428215', name: 'HW P/Frame Raigonart 12*24 KCR', sentQty: 3, soldQty: 2, rate: 760.00 }
      ]
    };

    let items = [];
    if (window.RaigonCompare) {
      const compState = window.RaigonCompare.getStoreState(storeName);
      if (compState && (compState.pdfItems.length > 0 || compState.excelItems.length > 0)) {
        items = window.RaigonCompare.buildComparison(storeName).rows.map(r => ({
          code: r.code,
          name: r.name,
          sentQty: r.sentQty,
          soldQty: r.soldQty,
          rate: r.rate || 0
        }));
      }
    }

    if (items.length === 0 && defaultProducts[storeName]) {
      items = defaultProducts[storeName];
    }

    if (items.length === 0 && reports.length > 0) {
      items = reports.map(r => ({
        code: r.id,
        name: r.frameSize ? `${r.frameSize} ${r.frameType || 'Frame'}` : `${r.storeName} Frame Batch`,
        sentQty: Number(r.stockSupplied) || 0,
        soldQty: Number(r.soldQty) || 0,
        rate: 0
      }));
    }

    const enriched = items.map(it => {
      const sent = Number(it.sentQty) || 0;
      const sold = Number(it.soldQty) || 0;
      const bal = Math.max(0, sent - sold);
      const pct = sent > 0 ? Math.min(100, Math.round((sold / sent) * 100)) : 0;
      return { ...it, sentQty: sent, soldQty: sold, balance: bal, sellPct: pct };
    });

    const sortedHigh = enriched.slice().sort((a, b) => b.sellPct - a.sellPct || b.soldQty - a.soldQty);
    const highDemand = sortedHigh.slice(0, Math.min(2, sortedHigh.length));

    const sortedLow = enriched.slice().sort((a, b) => a.sellPct - b.sellPct || a.soldQty - b.soldQty);
    const highCodes = new Set(highDemand.map(h => h.code));
    const lowDemandPool = sortedLow.filter(l => !highCodes.has(l.code));
    const lowDemand = (lowDemandPool.length > 0 ? lowDemandPool : sortedLow).slice(0, 2);

    return {
      storeName,
      city: reports[0]?.city || storeName.replace(/^Lulu\s+/i, ''),
      manager: reports[0]?.managerName || 'Store Team',
      totalStock,
      totalSold,
      totalBalance,
      totalSales,
      totalPending,
      sellPct,
      highDemand,
      lowDemand
    };
  }

  // --- Auth State ---
  getAuth() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTH)) || { isLoggedIn: true, user: 'Admin' };
    } catch (e) {
      return { isLoggedIn: true, user: 'Admin' };
    }
  }

  setAuth(isLoggedIn, user = 'Admin') {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ isLoggedIn, user }));
  }

  // --- Brand Logo ---
  getCustomLogo() {
    const saved = localStorage.getItem(STORAGE_KEYS.LOGO);
    if (!saved || saved.includes('img2.png') || saved.includes('raigon_logo.svg')) {
      return 'assets/images/raigon_brand_clean.png?v=1';
    }
    return saved;
  }
}

window.RaigonStorage = new StorageManager();
