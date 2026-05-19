import { useNavigate } from 'react-router-dom';
import { Tabs, TabList, Tab, TabPanels, TabPanel, Button, Tag } from '@carbon/react';
import { Download, ChevronRight, WarningFilled, CheckmarkFilled, Document } from '@carbon/icons-react';
import { documentos } from '../data/mock';

const categorias = [
  { id: 'todas',         label: 'Todos' },
  { id: 'constancias',   label: 'Constancias' },
  { id: 'declaraciones', label: 'Declaraciones' },
  { id: 'opiniones',     label: 'Opiniones' },
];

function DocCard({ doc, onClick }) {
  const isWarn = doc.estatus === 'actualizar';
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      background: '#fff',
      border: '1px solid #e0e0e0',
      borderLeft: isWarn ? '4px solid #f1c21b' : '4px solid #24a148',
      marginBottom: '8px',
      borderRadius: '2px',
      gap: '12px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
        <Document size={24} style={{ color: '#525252', flexShrink: 0 }} />
        <div style={{ minWidth: 0 }}>
          <p style={{ fontSize: '14px', fontWeight: 500, color: '#161616', margin: '0 0 3px' }}>
            {doc.nombre}
          </p>
          <div style={{ display: 'flex', align: 'center', gap: '8px', fontSize: '12px', color: '#525252', flexWrap: 'wrap' }}>
            <span>{doc.fecha}</span>
            <span>·</span>
            <span>Hace {doc.hace}</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        {isWarn
          ? <Tag type="warm-gray" size="sm">⚠ Por actualizar</Tag>
          : <Tag type="green" size="sm">✓ {doc.estatusLabel}</Tag>
        }
        <Button
          kind="ghost"
          size="sm"
          renderIcon={Download}
          iconDescription="Descargar"
          hasIconOnly
          onClick={e => { e.stopPropagation(); alert('Descarga simulada — funcionalidad disponible en producción.'); }}
        />
        <Button
          kind="ghost"
          size="sm"
          onClick={onClick}
          style={{ padding: '6px 10px' }}
        >
          Ver <ChevronRight size={14} />
        </Button>
      </div>
    </div>
  );
}

export default function Documentos() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Mis documentos fiscales</h1>
        <p className="page-subtitle">{documentos.length} documentos disponibles</p>
      </div>

      <Tabs>
        <TabList aria-label="Categorías de documentos">
          {categorias.map(({ id, label }) => {
            const count = id === 'todas' ? documentos.length : documentos.filter(d => d.categoria === id).length;
            return (
              <Tab key={id}>{label} ({count})</Tab>
            );
          })}
        </TabList>
        <TabPanels>
          {categorias.map(({ id }) => {
            const docs = id === 'todas' ? documentos : documentos.filter(d => d.categoria === id);
            return (
              <TabPanel key={id}>
                <div style={{ marginTop: '16px' }}>
                  {docs.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state__icon">📄</div>
                      <p style={{ fontWeight: 500, color: '#161616' }}>Sin documentos en esta categoría</p>
                    </div>
                  ) : (
                    docs.map(doc => (
                      <DocCard
                        key={doc.id}
                        doc={doc}
                        onClick={() => navigate(`/documentos/${doc.id}`)}
                      />
                    ))
                  )}
                </div>
              </TabPanel>
            );
          })}
        </TabPanels>
      </Tabs>
    </div>
  );
}
