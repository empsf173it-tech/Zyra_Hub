/**
 * ZyraHub Seller Reports — Native Excel (.xlsx) Exporter
 *
 * Uses SheetJS (`XLSX`) for native multi-sheet `.xlsx` downloads with auto-fitted
 * column widths, and includes a built-in Excel SpreadsheetML (`.xls`) fallback
 * so exports still open directly in Microsoft Excel even offline.
 */
(function (global) {
  'use strict';

  function sanitizeSheetName(name) {
    return String(name || 'Report')
      .replace(/[\\/?*[\]:]/g, ' ')
      .trim()
      .slice(0, 31) || 'Report';
  }

  function formatDateStamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function autoFitColumns(rows) {
    if (!rows || !rows.length) return [];
    const keys = Object.keys(rows[0]);
    return keys.map(k => {
      const maxLen = Math.max(
        k.length,
        ...rows.map(r => String(r[k] == null ? '' : r[k]).length)
      );
      return { wch: Math.min(Math.max(maxLen + 3, 12), 48) };
    });
  }

  function xmlEscape(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Zero-dependency Excel XML Spreadsheet fallback (multi-sheet supported by MS Excel!)
  function downloadXmlExcelFallback(sheets, baseFileName, options) {
    const opts = options || {};
    const emptyMsg = opts.emptyMessage || 'No records available yet';
    const suffix = opts.fileSuffix ? `_${opts.fileSuffix}` : `-${formatDateStamp()}`;

    const worksheetsXml = sheets.map(s => {
      const sheetName = xmlEscape(sanitizeSheetName(s.name));
      const rows = s.rows && s.rows.length ? s.rows : [{ Info: s.emptyMessage || emptyMsg }];
      const headers = Object.keys(rows[0]);

      const headerCells = headers.map(h =>
        `<Cell ss:StyleID="hdr"><Data ss:Type="String">${xmlEscape(h)}</Data></Cell>`
      ).join('');

      const dataRows = rows.map(row => {
        const cells = headers.map(h => {
          const val = row[h];
          const isNum = typeof val === 'number' && Number.isFinite(val);
          return `<Cell><Data ss:Type="${isNum ? 'Number' : 'String'}">${xmlEscape(val == null ? '' : val)}</Data></Cell>`;
        }).join('');
        return `<Row>${cells}</Row>`;
      }).join('');

      return `
        <Worksheet ss:Name="${sheetName}">
          <Table>
            <Row>${headerCells}</Row>
            ${dataRows}
          </Table>
        </Worksheet>`;
    }).join('');

    const workbookXml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="hdr">
      <Font ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#4F46E5" ss:Pattern="Solid"/>
    </Style>
  </Styles>
  ${worksheetsXml}
</Workbook>`;

    const blob = new Blob([workbookXml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${baseFileName}${suffix}.xls`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  const ZyraHubExcel = {
    /**
     * Download one or multiple sheets as an Excel workbook (.xlsx)
     * @param {Array<{name: string, rows: Array<Object>, emptyMessage?: string}>} sheets
     * @param {string} baseFileName
     * @param {{fileSuffix?: string, emptyMessage?: string}} [options]
     */
    downloadWorkbook(sheets, baseFileName, options) {
      const safeBase = baseFileName || 'ZyraHub-Report';
      const opts = options || {};
      const emptyMsg = opts.emptyMessage || 'No records available yet';
      const suffix = opts.fileSuffix ? `_${opts.fileSuffix}` : `-${formatDateStamp()}`;

      if (typeof global.XLSX !== 'undefined' && global.XLSX.utils) {
        const wb = global.XLSX.utils.book_new();
        sheets.forEach(s => {
          const data = s.rows && s.rows.length ? s.rows : [{ Status: s.emptyMessage || emptyMsg }];
          const ws = global.XLSX.utils.json_to_sheet(data);
          ws['!cols'] = autoFitColumns(data);
          global.XLSX.utils.book_append_sheet(wb, ws, sanitizeSheetName(s.name));
        });
        global.XLSX.writeFile(wb, `${safeBase}${suffix}.xlsx`);
        return 'xlsx';
      }

      downloadXmlExcelFallback(sheets, safeBase, opts);
      return 'xls';
    },

    downloadSingleSheet(sheetName, rows, baseFileName, options) {
      return this.downloadWorkbook([{ name: sheetName, rows }], baseFileName || sheetName, options);
    }
  };

  global.ZyraHubExcel = ZyraHubExcel;
})(window);
