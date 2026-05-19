import { useParams, useNavigate } from 'react-router-dom';
import { Breadcrumb, BreadcrumbItem, Tag, Button, OrderedList, ListItem, Tile } from '@carbon/react';
import { ArrowLeft, Launch, CheckmarkFilled } from '@carbon/icons-react';
import { obligaciones } from '../data/mock';

const urgenciaConfig = {
  urgente:    { tag: 'red',   label: 'Urgente',    color: '#da1e28' },
  proxima:    { tag: 'warm-gray', label: 'Próxima', color: '#996600' },
  futura:     { tag: 'blue',  label: 'En tiempo',  color: '#0043ce' },
  completada: { tag: 'green', label: 'Completada', color: '#24a148' },
};

const fmt = (d) =>
  new Date(d + 'T12:00:00').toLocaleDateString('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

export default function ObligacionDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ob = obligaciones.find(o => o.id === id);

  if (!ob) {
    return (
      <div className="page">
        <p style={{ color: '#525252' }}>Obligación no encontrada.</p>
        <Button kind="ghost" onClick={() => navigate('/obligaciones')}>← Volver</Button>
      </div>
    );
  }

  const cfg = urgenciaConfig[ob.urgencia];
  const relacionadas = obligaciones.filter(r => ob.relacionadas.includes(r.id));

  return (
    <div className="page" style={{ maxWidth: '760px' }}>

      <Breadcrumb noTrailingSlash style={{ marginBottom: '20px' }}>
        <BreadcrumbItem onClick={() => navigate('/obligaciones')} style={{ cursor: 'pointer' }}>
          Mis obligaciones
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>{ob.nombre}</BreadcrumbItem>
      </Breadcrumb>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <Tag type={cfg.tag}>{cfg.label}</Tag>
          {ob.urgencia !== 'completada' && (
            <span style={{ fontSize: '13px', color: cfg.color, fontWeight: 600 }}>
              Vence en {ob.diasRestantes} días
            </span>
          )}
          {ob.urgencia === 'completada' && ob.fechaPresentacion && (
            <span style={{ fontSize: '13px', color: '#24a148', fontWeight: 600 }}>
              Presentada el {new Date(ob.fechaPresentacion + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          )}
        </div>
        <h1 style={{ fontSize: '26px', fontWeight: 400, margin: '0 0 4px', color: '#161616' }}>
          {ob.nombre}
        </h1>
        <p style={{ fontSize: '14px', color: '#525252', margin: 0 }}>{ob.descripcion}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

        {/* ¿Qué es? */}
        <Tile style={{ padding: '20px 24px' }}>
          <p className="section-label">¿Qué es esto?</p>
          <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6, margin: 0 }}>
            {ob.queEs}
          </p>
        </Tile>

        {/* ¿Por qué aplica? */}
        <Tile style={{ padding: '20px 24px' }}>
          <p className="section-label">¿Por qué me aplica?</p>
          <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6, margin: 0 }}>
            {ob.porQueAplica}
          </p>
        </Tile>

        {/* Fecha límite */}
        {ob.urgencia !== 'completada' && (
          <Tile style={{ padding: '20px 24px', background: ob.urgencia === 'urgente' ? '#fff1f1' : undefined }}>
            <p className="section-label">Fecha límite</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '20px' }}>📅</span>
              <div>
                <p style={{ fontSize: '16px', fontWeight: 600, color: cfg.color, margin: 0 }}>
                  {fmt(ob.fechaLimite)}
                </p>
                <p style={{ fontSize: '13px', color: '#525252', margin: '2px 0 0' }}>
                  En {ob.diasRestantes} días
                </p>
              </div>
            </div>
          </Tile>
        )}

        {/* Consecuencias */}
        {ob.consecuencias.length > 0 && (
          <Tile style={{ padding: '20px 24px', background: '#fff8f8' }}>
            <p className="section-label">¿Qué pasa si no actúo a tiempo?</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ob.consecuencias.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', fontSize: '14px', color: '#161616', lineHeight: 1.5 }}>
                  <span style={{ color: '#da1e28', flexShrink: 0 }}>•</span>
                  {c}
                </div>
              ))}
            </div>
          </Tile>
        )}

        {/* Pasos */}
        {ob.pasos.length > 0 && (
          <Tile style={{ padding: '20px 24px' }}>
            <p className="section-label">¿Qué debo hacer?</p>
            <OrderedList>
              {ob.pasos.map((paso, i) => (
                <ListItem key={i} style={{ fontSize: '14px', color: '#161616', marginBottom: '8px', lineHeight: 1.5 }}>
                  {paso}
                </ListItem>
              ))}
            </OrderedList>
          </Tile>
        )}

        {/* Completada */}
        {ob.urgencia === 'completada' && (
          <div className="alert-banner alert-banner--ok">
            <CheckmarkFilled size={20} style={{ color: '#24a148' }} />
            <p style={{ fontSize: '14px', color: '#161616', margin: 0 }}>
              Esta obligación fue presentada exitosamente.{' '}
              {ob.monto && `Monto pagado: $${ob.monto.toLocaleString('es-MX')} MXN.`}
            </p>
          </div>
        )}

        {/* CTAs */}
        {ob.urgencia !== 'completada' && (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Button renderIcon={Launch} onClick={() => window.open('https://sat.gob.mx', '_blank')}>
              Ir al portal SAT
            </Button>
            <Button kind="secondary">
              Marcar como presentada
            </Button>
          </div>
        )}

        {/* Relacionadas */}
        {relacionadas.length > 0 && (
          <div style={{ marginTop: '8px' }}>
            <p className="section-label">Ver también</p>
            {relacionadas.map(r => (
              <div
                key={r.id}
                onClick={() => navigate(`/obligaciones/${r.id}`)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: '#f4f4f4',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  marginBottom: '8px',
                  fontSize: '14px',
                  color: '#0f62fe',
                }}
              >
                → {r.nombre} (vence {fmt(r.fechaLimite)})
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
