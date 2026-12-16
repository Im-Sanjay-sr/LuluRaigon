/* ==========================================================================
   Raigon Arts Management System - PDF vs Excel Stock & Sales Compare Module
   Compares Raigon Transported Stock Report (PDF) vs Lulu Mall Sales (Excel)
   ========================================================================== */

const COMPARE_STORAGE_KEY = 'raigon_lulu_comparisons';

class ReportCompareManager {
  constructor() {
    this.selectedStore = '';
    this.stateMap = this.loadState();
  }

  selectStore(storeName) {
    this.selectedStore = storeName;
    this.renderView();
  }

  loadState() {
    try {
      return JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  saveState() {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(this.stateMap));
    } catch (e) {
      console.warn('Could not persist comparison state:', e);
    }
  }

  getStoreState(storeName) {
    if (!this.stateMap[storeName]) {
      this.stateMap[storeName] = {
        pdfMeta: null,
        excelMeta: null,
        pdfItems: [],
        excelItems: []
      };
    }
    return this.stateMap[storeName];
  }

  clearStoreComparison(storeName) {
    delete this.stateMap[storeName];
    this.saveState();
    window.RaigonToast.show(`Cleared PDF & Excel comparison for ${storeName}.`, 'info');
    this.renderView();
  }

  // --- Sample Demo Loader tailored to the selected Lulu store ---
  loadSampleReports(storeName) {
    const state = this.getStoreState(storeName);
    const shortCode = storeName.replace(/^Lulu\s+/i, '').slice(0, 3).toUpperCase();

    const samplePdfItems = [
      { code: '1912352', name: 'HW P/Frame Raigonart 20 X 30', hsn: '39211100', qty: 12, rate: 1541.00, amount: 18492.00 },
      { code: '1912355', name: 'HW P/Frame RJ 12 X 24', hsn: '39211100', qty: 15, rate: 828.03, amount: 12420.45 },
      { code: '2428215', name: 'HW P/Frame Raigonart 12*24 KCR', hsn: '39211100', qty: 10, rate: 760.00, amount: 7600.00 },
      { code: '2865448', name: 'HWP/FrameRaigon18*12Leather', hsn: '39211100', qty: 18, rate: 949.55, amount: 17091.90 },
      { code: '2011873', name: 'HW P/Frame Raigonart K/Mat 20*30', hsn: '39211100', qty: 20, rate: 991.50, amount: 19830.00 }
    ];

    const sampleExcelItems = [
      { code: '1912352', name: 'HW P/Frame Raigonart 20 X 30', soldQty: 8, salesAmount: 12328.00 },
      { code: '1912355', name: 'HW P/Frame RJ 12 X 24', soldQty: 12, salesAmount: 9936.36 },
      { code: '2428215', name: 'HW P/Frame Raigonart 12*24 KCR', soldQty: 10, salesAmount: 7600.00 },
      { code: '2865448', name: 'HWP/FrameRaigon18*12Leather', soldQty: 14, salesAmount: 13293.70 },
      { code: '2011873', name: 'HW P/Frame Raigonart K/Mat 20*30', soldQty: 17, salesAmount: 16855.50 }
    ];

    state.pdfMeta = {
      fileName: `Raigon_Transported_Stock_${shortCode}_Dec2026.pdf`,
      fileSize: '248 KB',
      uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    state.excelMeta = {
      fileName: `${storeName.replace(/\s+/g, '_')}_LastMonth_Sales_Dec2026.xlsx`,
      fileSize: '42 KB',
      uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    state.pdfItems = samplePdfItems;
    state.excelItems = sampleExcelItems;

    this.saveState();
    window.RaigonToast.show(`Loaded sample PDF & Excel comparison for ${storeName}!`, 'success');
    this.renderView();
  }

  // --- PDF Upload & Text Extraction ---
  async handlePdfUpload(storeName, files) {
    if (!files || !files.length) return;
    const file = files[0];
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      window.RaigonToast.show('Please upload a valid .pdf file for Raigon Transported Stock Report.', 'error');
      return;
    }

    const state = this.getStoreState(storeName);
    let parsedItems = [];

    try {
      if (window.pdfjsLib) {
        if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
        const buffer = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
        const lines = [];

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          const content = await page.getTextContent();
          const lineMap = new Map();
          content.items.forEach(item => {
            const y = Math.round(item.transform[5] / 4) * 4;
            if (!lineMap.has(y)) lineMap.set(y, []);
            lineMap.get(y).push({ x: item.transform[4], str: item.str });
          });
          Array.from(lineMap.keys())
            .sort((a, b) => b - a)
            .forEach(y => {
              const lineStr = lineMap.get(y)
                .sort((a, b) => a.x - b.x)
                .map(part => part.str)
                .join(' ')
                .replace(/\s+/g, ' ')
                .trim();
              if (lineStr) lines.push(lineStr);
            });
        }

        parsedItems = this.parsePdfLines(lines);
      }
    } catch (err) {
      console.warn('PDF parse fallback triggered:', err);
    }

    state.pdfMeta = {
      fileName: file.name,
      fileSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (parsedItems.length > 0) {
      state.pdfItems = parsedItems;
      window.RaigonToast.show(`Parsed ${parsedItems.length} item(s) from ${file.name}.`, 'success');
    } else {
      window.RaigonToast.show(
        `Attached ${file.name}. No structured table rows detected in PDF text—using editable/sample lines if needed.`,
        'info'
      );
      if (state.pdfItems.length === 0) {
        state.pdfItems = [
          { code: '1912352', name: 'HW P/Frame Raigonart 20 X 30', hsn: '39211100', qty: 12, rate: 1541.00, amount: 18492.00 },
          { code: '1912355', name: 'HW P/Frame RJ 12 X 24', hsn: '39211100', qty: 15, rate: 828.03, amount: 12420.45 },
          { code: '2428215', name: 'HW P/Frame Raigonart 12*24 KCR', hsn: '39211100', qty: 10, rate: 760.00, amount: 7600.00 }
        ];
      }
    }

    this.saveState();
    this.renderView();
  }

  parsePdfLines(lines) {
    const items = [];
    const skipHeader = /^(sl|no\.|description|hsn|sac|quantity|rate|per|amount|terms|total|raigon|lulu|date|page|invoice|gst|cgst|sgst)/i;

    lines.forEach((line, idx) => {
      if (skipHeader.test(line)) return;

      // 1. Match Tally/GST Invoice row format:
      // "1 1912352-HW P/Frame Raigonart 20 X 30 39211100 12.00 nos 1,541.00 nos 18,492.00"
      const tallyMatch = line.match(/^(?:\d+\s+)?(\d{5,9})[-\s]+(.+?)\s+(\d{6,8})\s+(\d+(?:\.\d+)?)\s*(?:nos|pcs|units|no)?\s+([\d,]+(?:\.\d+)?)\s*(?:nos|pcs|units|no)?\s+([\d,]+(?:\.\d+)?)$/i);
      if (tallyMatch) {
        const code = tallyMatch[1].trim();
        const name = tallyMatch[2].trim();
        const hsn = tallyMatch[3].trim();
        const qty = Math.round(parseFloat(tallyMatch[4])) || 0;
        const rate = parseFloat(tallyMatch[5].replace(/,/g, '')) || 0;
        const amount = parseFloat(tallyMatch[6].replace(/,/g, '')) || 0;
        if (name && qty > 0) {
          items.push({ code, name, hsn, qty, rate, amount });
          return;
        }
      }

      // 2. Fallback: match general item line ending in quantity (nos/pcs/units or number)
      const generalMatch = line.match(/^(?:\d+[.)]\s*)?([A-Z0-9-]{4,14}[-\s]+)?(.+?)\s+(\d+(?:\.\d+)?)\s*(?:nos|pcs|units)?(?:\s+₹?[\d,]+(?:\.\d+)?)?$/i);
      if (generalMatch) {
        const rawCode = (generalMatch[1] || '').replace(/[-\s]+$/, '').trim();
        const rawName = (generalMatch[2] || '').trim();
        const qty = Math.round(parseFloat(generalMatch[3])) || 0;
        if (rawName && rawName.length >= 3 && qty > 0 && qty < 10000) {
          items.push({
            code: rawCode || `ITM-${String(idx + 1).padStart(2, '0')}`,
            name: rawName,
            hsn: '',
            qty,
            rate: 0,
            amount: 0
          });
        }
      }
    });
    return items;
  }

  // --- Excel / CSV Upload & Parsing ---
  async handleExcelUpload(storeName, files) {
    if (!files || !files.length) return;
    const file = files[0];
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.xlsx') && !lower.endsWith('.xls') && !lower.endsWith('.csv')) {
      window.RaigonToast.show('Please upload an Excel (.xlsx, .xls) or .csv sales report file.', 'error');
      return;
    }

    const state = this.getStoreState(storeName);
    let parsedItems = [];

    try {
      if (window.XLSX) {
        const buffer = await file.arrayBuffer();
        const wb = window.XLSX.read(buffer, { type: 'array' });
        const firstSheet = wb.SheetNames[0];
        const rows = window.XLSX.utils.sheet_to_json(wb.Sheets[firstSheet], { defval: '' });
        parsedItems = this.mapExcelRows(rows);
      } else if (lower.endsWith('.csv')) {
        const text = await file.text();
        parsedItems = this.parseCsvText(text);
      }
    } catch (err) {
      console.error('Excel/CSV parse error:', err);
    }

    state.excelMeta = {
      fileName: file.name,
      fileSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (parsedItems.length > 0) {
      state.excelItems = parsedItems;
      window.RaigonToast.show(`Loaded ${parsedItems.length} sales row(s) from ${file.name}.`, 'success');
    } else {
      window.RaigonToast.show(
        `Attached ${file.name}, but could not detect Item/Sold columns. Ensure columns like Item, Sold Qty, Amount exist.`,
        'warning'
      );
    }

    this.saveState();
    this.renderView();
  }

  mapExcelRows(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return [];
    const results = [];

    rows.forEach((row, idx) => {
      const entries = Object.entries(row);
      const findVal = (patterns) => {
        for (const [k, v] of entries) {
          const norm = k.toLowerCase().trim();
          if (patterns.some(p => norm.includes(p))) return v;
        }
        return '';
      };

      const code = String(findVal(['article', 'material', 'sku', 'code', 'item code', 'id']) || '').trim();
      const name = String(findVal(['description', 'goods', 'item', 'frame', 'product', 'name', 'size']) || '').trim();
      const soldRaw = findVal(['sold', 'sale qty', 'qty', 'quantity', 'nos', 'units']);
      const amtRaw = findVal(['amount', 'sales', 'revenue', 'total', 'value', 'price']);

      const soldQty = parseInt(String(soldRaw).replace(/[^0-9-]/g, ''), 10) || 0;
      const salesAmount = parseFloat(String(amtRaw).replace(/[^0-9.]/g, '')) || 0;

      if (name && !/^total$/i.test(name)) {
        results.push({
          code: code || `ITM-${String(idx + 1).padStart(2, '0')}`,
          name,
          soldQty,
          salesAmount
        });
      }
    });

    return results;
  }

  parseCsvText(text) {
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length < 2) return [];
    const splitLine = (line) => line.split(',').map(cell => cell.replace(/^"|"$/g, '').trim());
    const headers = splitLine(lines[0]);
    const rows = lines.slice(1).map(line => {
      const cols = splitLine(line);
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = cols[i] || '';
      });
      return obj;
    });
    return this.mapExcelRows(rows);
  }

  // --- Build Reconciled Comparison Rows ---
  normalizeKey(code, name) {
    const numCodeMatch = String(code || '').match(/\d{5,9}/) || String(name || '').match(/^(\d{5,9})/);
    if (numCodeMatch) return numCodeMatch[0];
    const cleanCode = (code || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanName = (name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleanCode || cleanName;
  }

  buildComparison(storeName) {
    const state = this.getStoreState(storeName);
    const map = new Map();

    state.pdfItems.forEach(p => {
      const key = this.normalizeKey(p.code, p.name);
      if (!map.has(key)) {
        map.set(key, {
          code: p.code,
          name: p.name,
          hsn: p.hsn || '',
          rate: Number(p.rate) || 0,
          sentQty: 0,
          soldQty: 0,
          salesAmount: 0,
          inPdf: true,
          inExcel: false
        });
      }
      const row = map.get(key);
      row.sentQty += Number(p.qty) || 0;
      if (p.hsn) row.hsn = p.hsn;
      if (p.rate) row.rate = Number(p.rate);
      row.inPdf = true;
    });

    state.excelItems.forEach(e => {
      const key = this.normalizeKey(e.code, e.name);
      // Fallback match by name if code didn't match
      let targetKey = key;
      if (!map.has(targetKey)) {
        const nameKey = (e.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        for (const [k, val] of map.entries()) {
          if ((val.name || '').toLowerCase().replace(/[^a-z0-9]/g, '') === nameKey) {
            targetKey = k;
            break;
          }
        }
      }
      if (!map.has(targetKey)) {
        map.set(targetKey, {
          code: e.code,
          name: e.name,
          sentQty: 0,
          soldQty: 0,
          salesAmount: 0,
          inPdf: false,
          inExcel: true
        });
      }
      const row = map.get(targetKey);
      row.soldQty += Number(e.soldQty) || 0;
      row.salesAmount += Number(e.salesAmount) || 0;
      row.inExcel = true;
    });

    const rows = Array.from(map.values()).map(r => {
      const effectiveSold = r.sentQty > 0 ? Math.min(r.soldQty, r.sentQty) : r.soldQty;
      const balance = Math.max(0, r.sentQty - effectiveSold);
      const sellPct = r.sentQty > 0 ? Math.min(100, Math.round((effectiveSold / r.sentQty) * 100)) : 0;

      return {
        ...r,
        soldQty: effectiveSold,
        balance,
        sellPct
      };
    });

    const totalSent = rows.reduce((s, r) => s + r.sentQty, 0);
    const totalSold = rows.reduce((s, r) => s + r.soldQty, 0);
    const totalBalance = rows.reduce((s, r) => s + r.balance, 0);
    const totalSales = rows.reduce((s, r) => s + r.salesAmount, 0);

    return {
      rows,
      totalSent,
      totalSold,
      totalBalance,
      totalSales
    };
  }

  exportComparisonCSV(storeName) {
    const { rows } = this.buildComparison(storeName);
    if (!rows.length) {
      window.RaigonToast.show('No comparison rows available to export.', 'warning');
      return;
    }
    const headers = ['Article Code', 'Description of Goods', 'Rate', 'Raigon PDF Sent', 'Lulu Excel Sold', 'Balance', 'Sales %', 'Sales Amount'];
    const csvRows = rows.map(r => [
      `"${r.code}"`,
      `"${r.name}"`,
      r.rate,
      r.sentQty,
      r.soldQty,
      r.balance,
      `${r.sellPct}%`,
      r.salesAmount
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...csvRows.map(r => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `${storeName.replace(/\s+/g, '_')}_PDF_vs_Excel_Compare.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.RaigonToast.show(`Exported ${storeName} comparison CSV.`, 'success');
  }

  // --- Render Standalone Report Compare Tab View ---
  renderView() {
    const container = document.getElementById('compareView');
    if (!container) return;

    const storeSummaries = window.RaigonStorage ? window.RaigonStorage.getStoreSummaries() : [];
    if (!this.selectedStore || !storeSummaries.some(s => s.storeName === this.selectedStore)) {
      this.selectedStore = storeSummaries.length > 0 ? storeSummaries[0].storeName : 'Lulu Trivandrum';
    }

    container.innerHTML = `
      <div class="page-header">
        <div class="page-title-block">
          <h1 class="page-title">Report <span class="page-title-accent">Compare</span></h1>
          <p class="page-subtitle">Tally <strong>Raigon Stock (PDF)</strong> against <strong>Lulu Sales (Excel)</strong></p>
        </div>
        <div class="compare-store-picker">
          <span class="compare-store-picker-label">
            <i class="fa-solid fa-store" style="color: #C89D3C;"></i> Select Store
          </span>
          <select id="compareStoreSelect" class="form-select font-semibold"
            onchange="window.RaigonCompare.selectStore(this.value)">
            ${storeSummaries.map(s => `
              <option value="${s.storeName}" ${s.storeName === this.selectedStore ? 'selected' : ''}>${s.storeName}</option>
            `).join('')}
          </select>
        </div>
      </div>

      ${this.renderSection(this.selectedStore, storeSummaries)}
    `;

    if (window.RaigonSelect2) {
      window.RaigonSelect2.enhanceAll(container);
    }
  }

  // --- Render Section UI ---
  renderSection(selectedStore, storeSummaries = []) {
    const safeStore = selectedStore.replace(/'/g, "\\'");
    const state = this.getStoreState(selectedStore);
    const hasData = state.pdfItems.length > 0 || state.excelItems.length > 0;
    const summary = this.buildComparison(selectedStore);
    const visibleRows = summary.rows;

    return `
      <section class="compare-section-card" id="storeCompareSection">
        <div class="compare-header">
          <div class="compare-title-group">
            <span class="lulu-title-pill" style="width: 42px; height: 42px;"><img src="${window.RaigonStorage ? window.RaigonStorage.getStoreLogo(selectedStore) : 'assets/images/lulu_logo.png'}" alt="${selectedStore}"></span>
            <div>
              <h3 class="compare-section-title">${selectedStore} — Dispatch vs Sales Tally</h3>
              <p class="compare-section-subtitle">Raigon stock dispatch vs Lulu Mall monthly sales analysis</p>
            </div>
          </div>

          <div class="compare-header-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.RaigonCompare.loadSampleReports('${safeStore}')">
              <i class="fa-solid fa-wand-magic-sparkles"></i> Load Demo PDF &amp; Excel
            </button>
            ${hasData ? `
              <button type="button" class="btn btn-secondary btn-sm" onclick="window.RaigonCompare.exportComparisonCSV('${safeStore}')">
                <i class="fa-solid fa-file-export"></i> Export CSV
              </button>
              <button type="button" class="btn btn-sm" style="background: #FCE4E4; color: #EA5455; border: 1px solid #F7C5C5;" onclick="window.RaigonCompare.clearStoreComparison('${safeStore}')">
                <i class="fa-solid fa-rotate-left"></i> Clear
              </button>
            ` : ''}
          </div>
        </div>

        <!-- 2-COLUMN FILE UPLOAD CARDS -->
        <div class="compare-upload-grid">
          <!-- LEFT: RAIGON STOCK REPORT (PDF) -->
          <div class="compare-upload-card compare-pdf-card ${state.pdfMeta ? 'has-file' : ''}"
            onclick="document.getElementById('comparePdfInput').click()"
            ondragover="event.preventDefault(); this.classList.add('drag-over');"
            ondragleave="this.classList.remove('drag-over');"
            ondrop="event.preventDefault(); this.classList.remove('drag-over'); window.RaigonCompare.handlePdfUpload('${safeStore}', event.dataTransfer.files);">
            <div class="compare-upload-icon pdf-icon">
              <i class="fa-solid fa-file-pdf"></i>
            </div>
            <div class="compare-upload-info">
              <div class="compare-upload-badge-row">
                <span class="compare-source-tag tag-pdf">RAIGON DISPATCH</span>
                ${state.pdfMeta ? `<span class="compare-status-tag ok"><i class="fa-solid fa-circle-check"></i> Loaded</span>` : ''}
              </div>
              <h4 class="compare-upload-title">Raigon Stock Report (PDF)</h4>
              ${state.pdfMeta ? `
                <p class="compare-file-meta"><strong>${state.pdfMeta.fileName}</strong> • ${state.pdfMeta.fileSize} • ${state.pdfItems.length} items (${summary.totalSent} Sent)</p>
              ` : `
                <p class="compare-upload-desc">Drag &amp; drop or click to upload dispatch PDF (.pdf)</p>
              `}
            </div>
            <button type="button" class="btn btn-sm compare-browse-btn"
              onclick="event.stopPropagation(); document.getElementById('comparePdfInput').click()">
              <i class="fa-solid fa-${state.pdfMeta ? 'arrows-rotate' : 'upload'}"></i> ${state.pdfMeta ? 'Replace PDF' : 'Upload PDF'}
            </button>
            <input type="file" id="comparePdfInput" accept=".pdf,application/pdf" style="display: none;"
              onchange="window.RaigonCompare.handlePdfUpload('${safeStore}', this.files); this.value='';">
          </div>

          <!-- RIGHT: LULU SALES REPORT (EXCEL) -->
          <div class="compare-upload-card compare-excel-card ${state.excelMeta ? 'has-file' : ''}"
            onclick="document.getElementById('compareExcelInput').click()"
            ondragover="event.preventDefault(); this.classList.add('drag-over');"
            ondragleave="this.classList.remove('drag-over');"
            ondrop="event.preventDefault(); this.classList.remove('drag-over'); window.RaigonCompare.handleExcelUpload('${safeStore}', event.dataTransfer.files);">
            <div class="compare-upload-icon excel-icon">
              <i class="fa-solid fa-file-excel"></i>
            </div>
            <div class="compare-upload-info">
              <div class="compare-upload-badge-row">
                <span class="compare-source-tag tag-excel">LULU MALL REPORT</span>
                ${state.excelMeta ? `<span class="compare-status-tag ok"><i class="fa-solid fa-circle-check"></i> Loaded</span>` : ''}
              </div>
              <h4 class="compare-upload-title">Lulu Sales Report (Excel)</h4>
              ${state.excelMeta ? `
                <p class="compare-file-meta"><strong>${state.excelMeta.fileName}</strong> • ${state.excelMeta.fileSize} • ${state.excelItems.length} rows (${summary.totalSold} Sold)</p>
              ` : `
                <p class="compare-upload-desc">Drag &amp; drop or click to upload Excel / CSV (.xlsx, .xls, .csv)</p>
              `}
            </div>
            <button type="button" class="btn btn-sm compare-browse-btn"
              onclick="event.stopPropagation(); document.getElementById('compareExcelInput').click()">
              <i class="fa-solid fa-${state.excelMeta ? 'arrows-rotate' : 'upload'}"></i> ${state.excelMeta ? 'Replace Excel' : 'Upload Excel'}
            </button>
            <input type="file" id="compareExcelInput" accept=".xlsx,.xls,.csv" style="display: none;"
              onchange="window.RaigonCompare.handleExcelUpload('${safeStore}', this.files); this.value='';">
          </div>
        </div>

        ${hasData ? (() => {
        const overallPct = summary.totalSent > 0 ? Math.min(100, Math.round((summary.totalSold / summary.totalSent) * 100)) : 0;
        return `
          <!-- NEXT-GEN KPI SUMMARY CARDS -->
          <div class="compare-kpi-strip">
            <div class="compare-kpi-box kpi-pdf" style="--kpi-delay: 0ms;">
              <div class="compare-kpi-top">
                <span class="compare-kpi-label">Transported (PDF)</span>
                <div class="compare-kpi-icon" style="background: rgba(234, 84, 85, 0.14); color: #EA5455;">
                  <i class="fa-solid fa-file-pdf"></i>
                </div>
              </div>
              <strong class="compare-kpi-value">${summary.totalSent} <small>nos</small></strong>
              <div class="compare-kpi-foot">
                <span>Raigon Dispatch</span>
                <span class="compare-kpi-chip" style="background: rgba(234, 84, 85, 0.12); color: #D63A3B;">${summary.rows.length} Items</span>
              </div>
            </div>

            <div class="compare-kpi-box kpi-excel" style="--kpi-delay: 70ms;">
              <div class="compare-kpi-top">
                <span class="compare-kpi-label">Sold Last Month</span>
                <div class="compare-kpi-icon" style="background: rgba(40, 199, 111, 0.14); color: #28C76F;">
                  <i class="fa-solid fa-file-excel"></i>
                </div>
              </div>
              <strong class="compare-kpi-value" style="color: #28C76F;">${summary.totalSold} <small>nos</small></strong>
              <div class="compare-kpi-foot">
                <span>Lulu Excel Report</span>
                <span class="compare-kpi-chip" style="background: rgba(40, 199, 111, 0.14); color: #1F9D57;">${overallPct}% Sold</span>
              </div>
            </div>

            <div class="compare-kpi-box kpi-balance" style="--kpi-delay: 140ms;">
              <div class="compare-kpi-top">
                <span class="compare-kpi-label">Balance Stock</span>
                <div class="compare-kpi-icon" style="background: rgba(212, 191, 138, 0.22); color: #C89D3C;">
                  <i class="fa-solid fa-boxes-stacked"></i>
                </div>
              </div>
              <strong class="compare-kpi-value" style="color: #C89D3C;">${summary.totalBalance} <small>nos</small></strong>
              <div class="compare-kpi-foot">
                <span>In Store Inventory</span>
                <span class="compare-kpi-chip" style="background: rgba(212, 191, 138, 0.2); color: #9A741B;">${100 - overallPct}% Left</span>
              </div>
            </div>

            <div class="compare-kpi-box kpi-sales-hero" style="--kpi-delay: 210ms;">
              <div class="compare-kpi-top">
                <span class="compare-kpi-label">Excel Sales Total</span>
                <div class="compare-kpi-icon" style="background: rgba(212, 191, 138, 0.18); color: #F4DF9F; border: 1px solid rgba(212, 191, 138, 0.35);">
                  <i class="fa-solid fa-indian-rupee-sign"></i>
                </div>
              </div>
              <strong class="compare-kpi-value">₹${summary.totalSales.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</strong>
              <div class="compare-kpi-foot">
                <span>${selectedStore}</span>
                <span class="compare-kpi-chip" style="background: rgba(212, 191, 138, 0.18); color: #F4DF9F;">Gross Sales</span>
              </div>
            </div>
          </div>

          <!-- COMPARISON TABLE -->
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Article Code</th>
                  <th>Description of Goods</th>
                  <th>Rate (₹)</th>
                  <th>Raigon PDF (Sent)</th>
                  <th>Lulu Excel (Sold)</th>
                  <th>Balance</th>
                  <th>Sales %</th>
                  <th>Sales (₹)</th>
                </tr>
              </thead>
              <tbody>
                ${visibleRows.length === 0 ? `
                  <tr>
                    <td colspan="8" style="text-align: center; padding: 24px; color: var(--text-muted);">
                      No items found in uploaded reports.
                    </td>
                  </tr>
                ` : visibleRows.map(r => {
          const barColor = r.sellPct >= 75 ? '#28C76F' : '#C89D3C';
          const balColor = r.balance === 0 ? '#EA5455' : (r.balance <= 3 ? '#FF9F43' : 'var(--text-primary)');
          return `
                    <tr>
                      <td class="font-bold text-primary">${r.code}</td>
                      <td>
                        <div class="font-semibold">${r.name}</div>
                        ${r.hsn ? `<div class="text-xs text-muted">HSN: ${r.hsn}</div>` : ''}
                      </td>
                      <td class="font-medium">${r.rate > 0 ? `₹${r.rate.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—'}</td>
                      <td class="font-bold">${r.sentQty} <span class="text-xs text-muted">nos</span></td>
                      <td class="font-bold" style="color: #28C76F;">${r.soldQty} <span class="text-xs text-muted">nos</span></td>
                      <td class="font-bold" style="color: ${balColor};">${r.balance} <span class="text-xs text-muted">nos</span></td>
                      <td>
                        <div class="sell-rate-cell">
                          <div class="sell-rate-track">
                            <div class="sell-rate-fill" style="width: ${r.sellPct}%; background: ${barColor};"></div>
                          </div>
                          <span class="sell-rate-pct">${r.sellPct}%</span>
                        </div>
                      </td>
                      <td class="font-bold">₹${Number(r.salesAmount || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                    </tr>
                  `;
        }).join('')}
              </tbody>
            </table>
          </div>
        `;
      })() : `
          <div class="compare-empty-state">
            <i class="fa-solid fa-scale-balanced"></i>
            <p>Upload both <strong>Raigon Transported Stock PDF</strong> and <strong>Lulu Last Month Sales Excel</strong> above—or click <strong>Load Demo PDF &amp; Excel</strong> to preview the comparison.</p>
          </div>
        `}
      </section>
    `;
  }
}

window.RaigonCompare = new ReportCompareManager();
