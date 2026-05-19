import { useState, useEffect } from 'react';
import { Button, Tag } from '@carbon/react';
import { TrashCan, Download } from '@carbon/icons-react';

const TIPO_COLOR = {
  INGRESO: 'green',
  EGRESO: 'red',
  AUDITADO: 'blue',
  'IOT-STREAM': 'purple',
};

const ESTADO_COLOR = {
  RELACIONADA: 'green',
  'NO RELACIONADA': 'gray',
  MONITOREADO: 'purple',
  DISCREPANCIA: 'red',
  PENDIENTE: 'warm-gray',
};

function MiniBar({ value, max }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ flex: 1, height: '6px', background: '#e0e0e0', borderRadius: '3px' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: '#1B3A6B', borderRadius: '3px', transition: 'width 0.3s' }} />
      </div>
      <span style={{ fontSize: '11px', color: '#525252', minWidth: '60px', textAlign: 'right' }}>
        ${value.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
      </span>
    </div>
  );
}

export default function BaseDatos() {
  const [registros, setRegistros] = useState([]);
  const [filtro, setFiltro] = useState('TODOS');

  useEffect(() => {
    const load = () => setRegistros(JSON.parse(localStorage.getItem('amoxkin_registros') || '[]'));
    load();
    window.addEventListener('storage', load);
    return () => window.removeEventListener('storage', load);
  }, []);

  const eliminar = (id) => {
    const nuevo = registros.filter(r => r.id !== id);
    localStorage.setItem('amoxkin_registros', JSON.stringify(nuevo));
    setRegistros(nuevo);
  };

  const limpiarTodo = () => {
    if (!window.confirm('¿Eliminar todos los registros?')) return;
    localStorage.removeItem('amoxkin_registros');
    setRegistros([]);
  };

  const exportarCSV = () => {
    const header = 'ID,Folio,Fecha,RFC,Monto,Tipo,Estado';
    const rows = registros.map(r =>
      [r.id, r.folio, r.fecha, r.rfc, r.monto, r.tipo, r.estado].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `amoxkin_registros_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const tipos = ['TODOS', ...new Set(registros.map(r => r.tipo))];
  const filtrados = filtro === 'TODOS' ? registros : registros.filter(r => r.tipo === filtro);

  const totalCapital = registros.reduce((s, r) => s + (r.monto || 0), 0);
  const totalIngreso = registros.filter(r => r.tipo === 'INGRESO').reduce((s, r) => s + r.monto, 0);
  const totalEgreso = registros.filter(r => r.tipo === 'EGRESO').reduce((s, r) => s + r.monto, 0);
  const maxMonto = Math.max(...filtrados.map(r => r.monto || 0), 1);

  return (
    <div className="page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Base de Datos</h1>
          <p className="page-subtitle">Visualización y gestión de todos los registros</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button kind="secondary" size="sm" renderIcon={Download} onClick={exportarCSV} disabled={!registros.length}>
            Exportar CSV
          </Button>
          <Button kind="danger--ghost" size="sm" renderIcon={TrashCan} onClick={limpiarTodo} disabled={!registros.length}>
            Limpiar todo
          </Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
        {[
          { label: 'Capital Total', value: `$${totalCapital.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`, color: '#1B3A6B' },
          { label: 'Registros', value: registros.length, color: '#161616' },
          { label: 'Total Ingresos', value: `$${totalIngreso.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`, color: '#24a148' },
          { label: 'Total Egresos', value: `$${totalEgreso.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`, color: '#da1e28' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '20px' }}>
            <div style={{ fontSize: '22px', fontWeight: 300, color, marginBottom: '4px' }}>{value}</div>
            <div style={{ fontSize: '11px', color: '#525252', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
          </div>
        ))}
      </div>

      {registros.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">🗄️</div>
          <p style={{ fontSize: '16px', fontWeight: 400 }}>Sin registros aún</p>
          <p style={{ fontSize: '13px' }}>Usa Auditoría o Registro Manual para agregar datos.</p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {tipos.map(t => (
              <button
                key={t}
                onClick={() => setFiltro(t)}
                style={{
                  padding: '4px 14px',
                  borderRadius: '16px',
                  border: `1px solid ${filtro === t ? '#1B3A6B' : '#e0e0e0'}`,
                  background: filtro === t ? '#1B3A6B' : '#fff',
                  color: filtro === t ? '#fff' : '#525252',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: filtro === t ? 600 : 400,
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ background: '#fff', border: '1px solid #e0e0e0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f4f4f4' }}>
                  {['Folio', 'Fecha', 'RFC', 'Monto', 'Distribución', 'Tipo', 'Estado', ''].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#525252', borderBottom: '1px solid #e0e0e0' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtrados.map(r => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #f4f4f4' }}>
                    <td style={{ padding: '12px 16px', fontSize: '13px', fontFamily: 'monospace', color: '#161616' }}>{r.folio}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#525252' }}>{r.fecha}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#525252' }}>{r.rfc || '—'}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                      ${(r.monto || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: '12px 16px', minWidth: '160px' }}>
                      <MiniBar value={r.monto || 0} max={maxMonto} />
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <Tag type={TIPO_COLOR[r.tipo] || 'gray'}>{r.tipo}</Tag>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <Tag type={ESTADO_COLOR[r.estado] || 'gray'}>{r.estado}</Tag>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <button
                        onClick={() => eliminar(r.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#da1e28', padding: '4px' }}
                        title="Eliminar"
                      >
                        <TrashCan size={14} />
                      </button>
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
