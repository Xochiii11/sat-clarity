import { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { DocumentAdd, Analytics } from '@carbon/icons-react';
import * as XLSX from 'xlsx';

function extraerMontos(texto) {
  const matches = texto.match(/\d{1,3}(?:,\d{3})*(?:\.\d{2})/g) || [];
  return [...new Set(matches.map(n => parseFloat(n.replace(/,/g, ''))))].sort((a, b) => b - a);
}

function guardarRegistro(r) {
  const prev = JSON.parse(localStorage.getItem('amoxkin_registros') || '[]');
  localStorage.setItem('amoxkin_registros', JSON.stringify([...prev, r]));
}

export default function Auditoria() {
  const [pdfMontos, setPdfMontos] = useState([]);
  const [excelMontos, setExcelMontos] = useState([]);
  const [resultados, setResultados] = useState([]);
  const [procesando, setProcesando] = useState(false);
  const [pdfNombre, setPdfNombre] = useState('');
  const [excelNombre, setExcelNombre] = useState('');
  const [error, setError] = useState('');

  const handlePDF = async (file) => {
    if (!file) return;
    setProcesando(true);
    setError('');
    try {
      const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist');
      GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
      ).href;
      const buffer = await file.arrayBuffer();
      const pdf = await getDocument({ data: buffer }).promise;
      let texto = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        texto += content.items.map(item => item.str).join(' ');
      }
      setPdfMontos(extraerMontos(texto));
      setPdfNombre(file.name);
    } catch {
      setError('No se pudo leer el PDF. Verifica que no esté protegido.');
    }
    setProcesando(false);
  };

  const handleExcel = async (file) => {
    if (!file) return;
    setError('');
    try {
      const data = await file.arrayBuffer();
      const wb = XLSX.read(data);
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws);
      if (!rows.length) { setError('El Excel está vacío.'); return; }
      const colMonto = Object.keys(rows[0]).find(k =>
        k.toLowerCase().includes('monto') || k.toLowerCase().includes('total') || k.toLowerCase().includes('importe')
      );
      if (!colMonto) { setError('No se detectó columna de montos (debe llamarse "monto", "total" o "importe").'); return; }
      setExcelMontos(rows.map(r => parseFloat(r[colMonto])).filter(v => !isNaN(v)));
      setExcelNombre(file.name);
    } catch {
      setError('No se pudo leer el Excel.');
    }
  };

  const iniciarAuditoria = () => {
    const res = pdfMontos.map((monto, i) => {
      const coincide = excelMontos.some(m => Math.abs(m - monto) < 0.01);
      if (coincide) {
        guardarRegistro({
          id: `AUD-${Date.now()}-${i}`,
          folio: `AUDIT-${Math.round(monto)}`,
          fecha: new Date().toISOString().split('T')[0],
          rfc: 'RECEPTOR_VALIDO',
          monto,
          tipo: 'AUDITADO',
          estado: 'RELACIONADA',
        });
      }
      return { monto, coincide };
    });
    setResultados(res);
  };

  const coincidencias = resultados.filter(r => r.coincide).length;
  const discrepancias = resultados.filter(r => !r.coincide).length;

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Auditoría Fiscal</h1>
        <p className="page-subtitle">Cruce automático entre estado de cuenta (PDF) y facturas (Excel)</p>
      </div>

      {error && (
        <InlineNotification kind="error" title="Error" subtitle={error} style={{ marginBottom: 24 }} />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
        <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '24px', borderRadius: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <DocumentAdd size={20} style={{ color: '#1B3A6B' }} />
            <h4 style={{ margin: 0, color: '#161616', fontSize: '15px' }}>Estado de Cuenta (PDF)</h4>
          </div>
          <input
            type="file" accept=".pdf"
            onChange={e => handlePDF(e.target.files?.[0])}
            style={{ width: '100%', padding: '8px', border: '1px dashed #c6c6c6', borderRadius: '2px', cursor: 'pointer', background: '#fafafa' }}
          />
          {pdfNombre && (
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="blue">{pdfNombre}</Tag>
              <span style={{ fontSize: '12px', color: '#525252' }}>{pdfMontos.length} montos detectados</span>
            </div>
          )}
        </div>

        <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '24px', borderRadius: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <Analytics size={20} style={{ color: '#1B3A6B' }} />
            <h4 style={{ margin: 0, color: '#161616', fontSize: '15px' }}>Facturas (Excel)</h4>
          </div>
          <input
            type="file" accept=".xlsx,.xls"
            onChange={e => handleExcel(e.target.files?.[0])}
            style={{ width: '100%', padding: '8px', border: '1px dashed #c6c6c6', borderRadius: '2px', cursor: 'pointer', background: '#fafafa' }}
          />
          {excelNombre && (
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green">{excelNombre}</Tag>
              <span style={{ fontSize: '12px', color: '#525252' }}>{excelMontos.length} facturas cargadas</span>
            </div>
          )}
        </div>
      </div>

      <Button
        onClick={iniciarAuditoria}
        disabled={!pdfNombre || !excelNombre || procesando}
        style={{ marginBottom: '32px' }}
      >
        {procesando ? 'Procesando PDF...' : 'Iniciar Auditoría'}
      </Button>

      {resultados.length > 0 && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Registros analizados', value: resultados.length, color: '#1B3A6B' },
              { label: 'Coincidencias', value: coincidencias, color: '#24a148' },
              { label: 'Discrepancias', value: discrepancias, color: '#da1e28' },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '20px', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 300, color }}>{value}</div>
                <div style={{ fontSize: '12px', color: '#525252', marginTop: '4px' }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', border: '1px solid #e0e0e0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f4f4f4' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#525252', borderBottom: '1px solid #e0e0e0' }}>#</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#525252', borderBottom: '1px solid #e0e0e0' }}>Monto detectado (PDF)</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#525252', borderBottom: '1px solid #e0e0e0' }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {resultados.map((r, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f4f4f4' }}>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#8d8d8d' }}>{i + 1}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>
                      ${r.monto.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <Tag type={r.coincide ? 'green' : 'red'}>
                        {r.coincide ? '✓ COINCIDE' : '⚠ DISCREPANCIA'}
                      </Tag>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
