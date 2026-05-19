import { useNavigate } from 'react-router-dom';
import { Tabs, TabList, Tab, TabPanels, TabPanel, Tag } from '@carbon/react';
import { WarningFilled, InformationFilled, CheckmarkFilled, ChevronRight } from '@carbon/icons-react';
import { alertas } from '../data/mock';

const nivelConfig = {
  critica:     { Icon: () => <WarningFilled size={20} style={{ color: '#da1e28', flexShrink: 0 }} />, tag: 'red',       bannerClass: 'alert-banner--critica',     label: 'Crítica' },
  atencion:    { Icon: () => <WarningFilled size={20} style={{ color: '#f1c21b', flexShrink: 0 }} />, tag: 'warm-gray', bannerClass: 'alert-banner--atencion',    label: 'Atención' },
  informativa: { Icon: () => <InformationFilled size={20} style={{ color: '#0f62fe', flexShrink: 0 }} />, tag: 'blue', bannerClass: 'alert-banner--informativa', label: 'Info' },
};

function AlertaCard({ alerta, onClick }) {
  const cfg = nivelConfig[alerta.nivel];
  return (
    <div
      className={`alert-banner ${cfg.bannerClass}`}
      style={{ cursor: 'pointer', marginBottom: '8px' }}
      onClick={onClick}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1 }}>
        <cfg.Icon />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
            {!alerta.leida && (
              <span style={{
                background: '#da1e28', color: '#fff',
                fontSize: '10px', fontWeight: 700,
                padding: '1px 6px', borderRadius: '10px',
              }}>
                NUEVA
              </span>
            )}
            <Tag type={cfg.tag} size="sm">{cfg.label}</Tag>
            <span style={{ fontSize: '12px', color: '#8d8d8d' }}>{alerta.fecha}</span>
          </div>
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#161616', margin: '0 0 3px' }}>
            {alerta.titulo}
          </p>
          <p style={{ fontSize: '13px', color: '#525252', margin: 0 }}>
            {alerta.resumen}
          </p>
        </div>
      </div>
      <ChevronRight size={16} style={{ color: '#8d8d8d', flexShrink: 0, alignSelf: 'center' }} />
    </div>
  );
}

export default function Alertas() {
  const navigate = useNavigate();
  const noLeidas = alertas.filter(a => !a.leida);
  const criticas = alertas.filter(a => a.nivel === 'critica');
  const atencion = alertas.filter(a => a.nivel === 'atencion');
  const informativas = alertas.filter(a => a.nivel === 'informativa');

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Alertas</h1>
        <p className="page-subtitle">
          {noLeidas.length > 0
            ? `${noLeidas.length} alerta${noLeidas.length > 1 ? 's' : ''} sin revisar`
            : 'Todas las alertas revisadas'
          }
        </p>
      </div>

      <Tabs>
        <TabList aria-label="Filtro de alertas">
          <Tab>Todas ({alertas.length})</Tab>
          <Tab>Sin revisar ({noLeidas.length})</Tab>
        </TabList>
        <TabPanels>

          <TabPanel>
            <div style={{ marginTop: '16px' }}>
              {criticas.length === 0 && atencion.length === 0 ? (
                <div className="alert-banner alert-banner--ok" style={{ marginBottom: '16px' }}>
                  <CheckmarkFilled size={20} style={{ color: '#24a148' }} />
                  <p style={{ fontSize: '14px', color: '#161616', margin: 0 }}>
                    <strong>Sin alertas críticas.</strong> Tu situación fiscal está bajo control.
                  </p>
                </div>
              ) : null}

              {criticas.length > 0 && (
                <div style={{ marginBottom: '20px' }}>
                  <p className="section-label" style={{ color: '#da1e28' }}>CRÍTICAS</p>
                  {criticas.map(a => (
                    <AlertaCard key={a.id} alerta={a} onClick={() => navigate(`/alertas/${a.id}`)} />
                  ))}
                </div>
              )}

              {atencion.length > 0 && (
                <div style={{ marginBottom: '20px' }}>
                  <p className="section-label" style={{ color: '#996600' }}>ATENCIÓN RECOMENDADA</p>
                  {atencion.map(a => (
                    <AlertaCard key={a.id} alerta={a} onClick={() => navigate(`/alertas/${a.id}`)} />
                  ))}
                </div>
              )}

              {informativas.length > 0 && (
                <div>
                  <p className="section-label">INFORMATIVAS</p>
                  {informativas.map(a => (
                    <AlertaCard key={a.id} alerta={a} onClick={() => navigate(`/alertas/${a.id}`)} />
                  ))}
                </div>
              )}
            </div>
          </TabPanel>

          <TabPanel>
            <div style={{ marginTop: '16px' }}>
              {noLeidas.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state__icon">✓</div>
                  <p style={{ fontWeight: 500, color: '#161616' }}>Todo revisado</p>
                  <p style={{ fontSize: '13px' }}>No tienes alertas pendientes de revisar.</p>
                </div>
              ) : (
                noLeidas.map(a => (
                  <AlertaCard key={a.id} alerta={a} onClick={() => navigate(`/alertas/${a.id}`)} />
                ))
              )}
            </div>
          </TabPanel>

        </TabPanels>
      </Tabs>
    </div>
  );
}
