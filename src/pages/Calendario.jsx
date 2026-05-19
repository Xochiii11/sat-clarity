import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Tag } from '@carbon/react';
import { ChevronLeft, ChevronRight, ArrowRight } from '@carbon/icons-react';
import { eventos, obligaciones } from '../data/mock';

const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

const urgenciaTag = {
  urgente: { type: 'red', label: 'Urgente' },
  proxima: { type: 'warm-gray', label: 'Próxima' },
  futura:  { type: 'blue',     label: 'En tiempo' },
};

function CalendarioMes({ year, month, navigate: nav }) {
  const today = new Date();
  const firstDay = new Date(year, month, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthEvts = eventos.filter(e => e.mes === month && e.ano === year);

  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="calendar-grid">
      {DAYS.map(d => (
        <div key={d} className="calendar-grid__header">{d}</div>
      ))}
      {cells.map((day, i) => {
        if (!day) return <div key={`e-${i}`} className="calendar-grid__cell calendar-grid__cell--empty" />;
        const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
        const dayEvts = monthEvts.filter(e => e.dia === day);
        return (
          <div key={day} className={`calendar-grid__cell${isToday ? ' calendar-grid__cell--today' : ''}`}>
            {isToday
              ? <span className="calendar-day"><span className="calendar-day--today">{day}</span></span>
              : <span className="calendar-day">{day}</span>
            }
            {dayEvts.map(e => (
              <div
                key={e.id}
                className={`cal-event cal-event--${e.urgencia}`}
                onClick={() => nav(`/obligaciones/${e.obligacionId}`)}
                title={e.nombre}
              >
                {e.nombre}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function CalendarioLista({ year, month, navigate: nav }) {
  const today = new Date();
  const relevantEvts = eventos.filter(e =>
    (e.ano > year) || (e.ano === year && e.mes >= month)
  ).sort((a, b) => {
    if (a.ano !== b.ano) return a.ano - b.ano;
    if (a.mes !== b.mes) return a.mes - b.mes;
    return a.dia - b.dia;
  });

  if (!relevantEvts.length) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">📅</div>
        <p style={{ fontWeight: 500, color: '#161616' }}>Sin eventos fiscales próximos</p>
      </div>
    );
  }

  let lastMonth = null;
  return (
    <div style={{ marginTop: '16px' }}>
      {relevantEvts.map(evt => {
        const ob = obligaciones.find(o => o.id === evt.obligacionId);
        const monthLabel = `${MONTHS[evt.mes]} ${evt.ano}`;
        const showHeader = monthLabel !== lastMonth;
        lastMonth = monthLabel;
        return (
          <div key={evt.id}>
            {showHeader && (
              <p className="section-label" style={{ marginTop: '20px' }}>{monthLabel}</p>
            )}
            <div
              className={`card-row card-row--${evt.urgencia}`}
              onClick={() => nav(`/obligaciones/${evt.obligacionId}`)}
            >
              <div>
                <p style={{ fontSize: '13px', color: '#525252', margin: '0 0 2px' }}>
                  {evt.dia} de {MONTHS[evt.mes]}
                </p>
                <p style={{ fontSize: '14px', fontWeight: 500, color: '#161616', margin: 0 }}>
                  {evt.nombre}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {ob && (
                  <span style={{ fontSize: '12px', color: '#525252' }}>
                    En {ob.diasRestantes} días
                  </span>
                )}
                <Tag type={urgenciaTag[evt.urgencia].type} size="sm">
                  {urgenciaTag[evt.urgencia].label}
                </Tag>
                <ArrowRight size={14} style={{ color: '#8d8d8d' }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Calendario() {
  const navigate = useNavigate();
  const today = new Date();
  const [view, setView] = useState('mes');
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Calendario fiscal</h1>
        <p className="page-subtitle">Tus fechas importantes en un solo lugar</p>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Button kind="ghost" size="sm" hasIconOnly renderIcon={ChevronLeft}
            iconDescription="Mes anterior" onClick={prevMonth}
          />
          <span style={{ fontSize: '16px', fontWeight: 500, color: '#161616', minWidth: '160px', textAlign: 'center' }}>
            {MONTHS[month]} {year}
          </span>
          <Button kind="ghost" size="sm" hasIconOnly renderIcon={ChevronRight}
            iconDescription="Mes siguiente" onClick={nextMonth}
          />
        </div>

        <div style={{
          display: 'flex',
          border: '1px solid #e0e0e0',
          borderRadius: '2px',
          overflow: 'hidden',
        }}>
          {['mes', 'lista'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: '6px 16px',
                fontSize: '13px',
                border: 'none',
                cursor: 'pointer',
                background: view === v ? '#0f62fe' : '#fff',
                color: view === v ? '#fff' : '#525252',
                fontWeight: view === v ? 600 : 400,
              }}
            >
              {v === 'mes' ? 'Mes' : 'Lista'}
            </button>
          ))}
        </div>
      </div>

      {/* Leyenda */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {[
          { cls: 'cal-event--urgente', label: 'Urgente (≤ 3 días)' },
          { cls: 'cal-event--proxima', label: 'Próxima (≤ 30 días)' },
          { cls: 'cal-event--futura',  label: 'En tiempo' },
        ].map(({ cls, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#525252' }}>
            <span className={`cal-event ${cls}`} style={{ padding: '2px 8px', fontSize: '11px' }}>●</span>
            {label}
          </div>
        ))}
      </div>

      {view === 'mes'
        ? <CalendarioMes year={year} month={month} navigate={navigate} />
        : <CalendarioLista year={year} month={month} navigate={navigate} />
      }
    </div>
  );
}
