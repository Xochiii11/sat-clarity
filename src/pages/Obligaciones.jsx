import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabList, Tab, TabPanels, TabPanel, Tag } from '@carbon/react';
import { ChevronRight, CheckmarkFilled } from '@carbon/icons-react';
import { obligaciones } from '../data/mock';

const urgenciaConfig = {
  urgente:    { tag: 'red',       label: 'Urgente',    section: 'URGENTE — Esta semana' },
  proxima:    { tag: 'warm-gray', label: 'Próxima',    section: 'PRÓXIMA — Este mes' },
  futura:     { tag: 'blue',      label: 'En tiempo',  section: 'FUTURA — Próximo mes' },
  completada: { tag: 'green',     label: 'Completada', section: 'COMPLETADAS' },
};

const fmt = (d) =>
  new Date(d + 'T12:00:00').toLocaleDateString('es-MX', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

function ObligacionCard({ ob, onClick }) {
  const cfg = urgenciaConfig[ob.urgencia];
  return (
    <div
      className={`card-row card-row--${ob.urgencia}`}
      onClick={onClick}
    >
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
          {ob.urgencia === 'completada' && (
            <CheckmarkFilled size={16} style={{ color: '#24a148', flexShrink: 0 }} />
          )}
          <p style={{ fontSize: '14px', fontWeight: 500, margin: 0, color: '#161616' }}>
            {ob.nombre}
          </p>
        </div>
        <p style={{ fontSize: '12px', color: '#525252', margin: 0 }}>
          {ob.descripcion}
        </p>
        {ob.urgencia === 'completada' && ob.fechaPresentacion && (
          <p style={{ fontSize: '11px', color: '#24a148', margin: '2px 0 0', fontWeight: 500 }}>
            Presentada el {fmt(ob.fechaPresentacion)}
          </p>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <div style={{ textAlign: 'right' }}>
          {ob.urgencia !== 'completada' ? (
            <>
              <p style={{ fontSize: '12px', color: '#525252', margin: '0 0 2px' }}>
                {fmt(ob.fechaLimite)}
              </p>
              <p style={{
                fontSize: '11px', fontWeight: 600, margin: 0,
                color: ob.urgencia === 'urgente' ? '#da1e28' : '#525252',
              }}>
                En {ob.diasRestantes} días
              </p>
            </>
          ) : (
            ob.monto && (
              <p style={{ fontSize: '12px', color: '#525252', margin: 0 }}>
                ${ob.monto.toLocaleString('es-MX')} MXN
              </p>
            )
          )}
        </div>
        <Tag type={cfg.tag} size="sm">{cfg.label}</Tag>
        <ChevronRight size={16} style={{ color: '#8d8d8d' }} />
      </div>
    </div>
  );
}

function ObligacionesLista({ items }) {
  const navigate = useNavigate();
  if (!items.length) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">✓</div>
        <p style={{ fontWeight: 500, color: '#161616' }}>Sin obligaciones en esta categoría</p>
        <p style={{ fontSize: '13px' }}>Todo está en orden por ahora.</p>
      </div>
    );
  }
  return (
    <div style={{ marginTop: '8px' }}>
      {items.map(ob => (
        <ObligacionCard
          key={ob.id}
          ob={ob}
          onClick={() => navigate(`/obligaciones/${ob.id}`)}
        />
      ))}
    </div>
  );
}

export default function Obligaciones() {
  const urgentes    = obligaciones.filter(o => o.urgencia === 'urgente');
  const proximas    = obligaciones.filter(o => o.urgencia === 'proxima');
  const futuras     = obligaciones.filter(o => o.urgencia === 'futura');
  const completadas = obligaciones.filter(o => o.urgencia === 'completada');
  const pendientes  = [...urgentes, ...proximas, ...futuras];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Mis obligaciones fiscales</h1>
        <p className="page-subtitle">
          {pendientes.length} obligaciones pendientes · {completadas.length} completadas
        </p>
      </div>

      <Tabs>
        <TabList aria-label="Filtro de obligaciones">
          <Tab>Todas ({obligaciones.length})</Tab>
          <Tab>Pendientes ({pendientes.length})</Tab>
          <Tab>Completadas ({completadas.length})</Tab>
        </TabList>
        <TabPanels>

          {/* Todas */}
          <TabPanel>
            {urgentes.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <p className="section-label" style={{ color: '#da1e28' }}>
                  URGENTE — Esta semana
                </p>
                <ObligacionesLista items={urgentes} />
              </div>
            )}
            {proximas.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <p className="section-label" style={{ color: '#996600' }}>
                  PRÓXIMA — Este mes
                </p>
                <ObligacionesLista items={proximas} />
              </div>
            )}
            {futuras.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <p className="section-label" style={{ color: '#0043ce' }}>
                  FUTURAS
                </p>
                <ObligacionesLista items={futuras} />
              </div>
            )}
            {completadas.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <p className="section-label">COMPLETADAS</p>
                <ObligacionesLista items={completadas} />
              </div>
            )}
          </TabPanel>

          {/* Pendientes */}
          <TabPanel>
            <div style={{ marginTop: '16px' }}>
              <ObligacionesLista items={pendientes} />
            </div>
          </TabPanel>

          {/* Completadas */}
          <TabPanel>
            <div style={{ marginTop: '16px' }}>
              <ObligacionesLista items={completadas} />
            </div>
          </TabPanel>

        </TabPanels>
      </Tabs>
    </div>
  );
}
