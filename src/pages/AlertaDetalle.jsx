import { useParams, useNavigate } from 'react-router-dom';
import { Breadcrumb, BreadcrumbItem, Button, Tag, Tile, OrderedList, ListItem } from '@carbon/react';
import { WarningFilled, InformationFilled, Launch, ChevronRight } from '@carbon/icons-react';
import { alertas, documentos } from '../data/mock';

const nivelConfig = {
  critica:     { Icon: WarningFilled,     color: '#da1e28', tag: 'red',       label: 'Crítica' },
  atencion:    { Icon: WarningFilled,     color: '#f1c21b', tag: 'warm-gray', label: 'Atención recomendada' },
  informativa: { Icon: InformationFilled, color: '#0f62fe', tag: 'blue',      label: 'Informativa' },
};

export default function AlertaDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const alerta = alertas.find(a => a.id === id);

  if (!alerta) {
    return (
      <div className="page">
        <p style={{ color: '#525252' }}>Alerta no encontrada.</p>
        <Button kind="ghost" onClick={() => navigate('/alertas')}>← Volver</Button>
      </div>
    );
  }

  const cfg = nivelConfig[alerta.nivel];
  const docRelacionado = alerta.documentoRelacionado
    ? documentos.find(d => d.id === alerta.documentoRelacionado)
    : null;

  return (
    <div className="page" style={{ maxWidth: '760px' }}>

      <Breadcrumb noTrailingSlash style={{ marginBottom: '20px' }}>
        <BreadcrumbItem onClick={() => navigate('/alertas')} style={{ cursor: 'pointer' }}>
          Alertas
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>{alerta.titulo}</BreadcrumbItem>
      </Breadcrumb>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <cfg.Icon size={22} style={{ color: cfg.color }} />
          <Tag type={cfg.tag}>{cfg.label}</Tag>
          <span style={{ fontSize: '12px', color: '#8d8d8d' }}>
            {!alerta.leida && '● Sin revisar · '}{alerta.fecha}
          </span>
        </div>
        <h1 style={{ fontSize: '24px', fontWeight: 400, margin: '0 0 4px', color: '#161616' }}>
          {alerta.titulo}
        </h1>
        <p style={{ fontSize: '14px', color: '#525252', margin: 0 }}>
          {alerta.resumen}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

        {/* ¿Qué detectamos? */}
        <Tile style={{ padding: '20px 24px' }}>
          <p className="section-label">¿Qué detectamos?</p>
          <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6, margin: 0 }}>
            {alerta.queDetectamos}
          </p>
        </Tile>

        {/* ¿Por qué importa? */}
        <Tile style={{ padding: '20px 24px' }}>
          <p className="section-label">¿Por qué importa?</p>
          <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6, margin: 0 }}>
            {alerta.porQueImporta}
          </p>
        </Tile>

        {/* ¿Qué hago? */}
        {alerta.queHago.length > 0 && (
          <Tile style={{ padding: '20px 24px' }}>
            <p className="section-label">¿Qué hago ahora?</p>
            <OrderedList>
              {alerta.queHago.map((paso, i) => (
                <ListItem key={i} style={{ fontSize: '14px', color: '#161616', marginBottom: '8px', lineHeight: 1.5 }}>
                  {paso}
                </ListItem>
              ))}
            </OrderedList>
          </Tile>
        )}

        {/* CTAs */}
        {alerta.queHago.length > 0 && (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Button renderIcon={Launch} onClick={() => window.open('https://sat.gob.mx', '_blank')}>
              Ir al portal SAT
            </Button>
            <Button kind="secondary">
              Marcar como resuelta
            </Button>
          </div>
        )}

        {/* Documento relacionado */}
        {docRelacionado && (
          <div>
            <p className="section-label">Ver documento relacionado</p>
            <div
              className="card-row"
              style={{ borderLeft: '4px solid #0f62fe' }}
              onClick={() => navigate(`/documentos/${docRelacionado.id}`)}
            >
              <div>
                <p style={{ fontSize: '14px', fontWeight: 500, margin: '0 0 2px', color: '#161616' }}>
                  {docRelacionado.nombre}
                </p>
                <p style={{ fontSize: '12px', color: '#525252', margin: 0 }}>
                  {docRelacionado.fecha} · Hace {docRelacionado.hace}
                </p>
              </div>
              <ChevronRight size={16} style={{ color: '#8d8d8d' }} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
