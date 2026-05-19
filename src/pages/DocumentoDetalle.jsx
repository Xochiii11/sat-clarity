import { useParams, useNavigate } from 'react-router-dom';
import { Breadcrumb, BreadcrumbItem, Button, Tag, Tile } from '@carbon/react';
import { Download, Launch, WarningFilled, CheckmarkFilled, Document } from '@carbon/icons-react';
import { documentos } from '../data/mock';

export default function DocumentoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = documentos.find(d => d.id === id);

  if (!doc) {
    return (
      <div className="page">
        <p style={{ color: '#525252' }}>Documento no encontrado.</p>
        <Button kind="ghost" onClick={() => navigate('/documentos')}>← Volver</Button>
      </div>
    );
  }

  const isWarn = doc.estatus === 'actualizar';

  return (
    <div className="page" style={{ maxWidth: '900px' }}>

      <Breadcrumb noTrailingSlash style={{ marginBottom: '20px' }}>
        <BreadcrumbItem onClick={() => navigate('/documentos')} style={{ cursor: 'pointer' }}>
          Mis documentos
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>{doc.nombre}</BreadcrumbItem>
      </Breadcrumb>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          {isWarn
            ? <Tag type="warm-gray">⚠ Actualización recomendada</Tag>
            : <Tag type="green">✓ {doc.estatusLabel}</Tag>
          }
        </div>
        <h1 style={{ fontSize: '24px', fontWeight: 400, margin: '0 0 4px', color: '#161616' }}>
          {doc.nombre}
        </h1>
        <p style={{ fontSize: '13px', color: '#525252', margin: 0 }}>
          Emitido el {doc.fecha} · Hace {doc.hace}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px', alignItems: 'start' }}>

        {/* Preview */}
        <div className="doc-preview">
          <Document size={48} style={{ color: '#8d8d8d' }} />
          <p style={{ fontSize: '15px', fontWeight: 500, color: '#525252', margin: 0 }}>
            {doc.nombre}
          </p>
          <p style={{ fontSize: '13px', color: '#8d8d8d', margin: 0 }}>
            Vista previa no disponible en el demo
          </p>
          <Button kind="secondary" renderIcon={Download}
            onClick={() => alert('Descarga simulada — funcionalidad disponible en producción.')}
          >
            Descargar documento
          </Button>
        </div>

        {/* Metadata */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Tile style={{ padding: '20px' }}>
            <p className="section-label">Información</p>
            {[
              ['Tipo',     doc.nombre],
              ['Fecha',    doc.fecha],
              ['Hace',     doc.hace],
              ['Estado',   doc.estatusLabel],
            ].map(([k, v]) => (
              <div key={k} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid #f4f4f4',
                fontSize: '13px',
              }}>
                <span style={{ color: '#525252' }}>{k}</span>
                <span style={{ color: '#161616', fontWeight: 500, textAlign: 'right', maxWidth: '160px' }}>{v}</span>
              </div>
            ))}
          </Tile>

          {isWarn && (
            <div className="alert-banner alert-banner--atencion">
              <WarningFilled size={18} style={{ color: '#f1c21b', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 600, margin: '0 0 4px', color: '#161616' }}>
                  ¿Por qué actualizar?
                </p>
                <p style={{ fontSize: '12px', color: '#525252', margin: 0, lineHeight: 1.4 }}>
                  {doc.descripcionEstatus}
                </p>
              </div>
            </div>
          )}

          {!isWarn && (
            <div className="alert-banner alert-banner--ok">
              <CheckmarkFilled size={18} style={{ color: '#24a148' }} />
              <p style={{ fontSize: '13px', color: '#161616', margin: 0, lineHeight: 1.4 }}>
                {doc.descripcionEstatus}
              </p>
            </div>
          )}

          <Button renderIcon={Download} style={{ width: '100%' }}
            onClick={() => alert('Descarga simulada — funcionalidad disponible en producción.')}
          >
            Descargar documento
          </Button>

          {isWarn && (
            <Button kind="secondary" renderIcon={Launch} style={{ width: '100%' }}
              onClick={() => window.open('https://sat.gob.mx', '_blank')}
            >
              Obtener versión nueva
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}
