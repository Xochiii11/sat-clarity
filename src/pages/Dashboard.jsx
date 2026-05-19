import { useNavigate } from 'react-router-dom';
import { Grid, Column, Tile, ClickableTile, Tag, Button } from '@carbon/react';
import {
  CheckmarkFilled, WarningFilled, ArrowRight,
  DocumentMultiple_01, CalendarHeatMap, Notification,
} from '@carbon/icons-react';
import { usuario, obligaciones, alertas } from '../data/mock';

const urgenciaTag = {
  urgente:    { type: 'red',       label: 'Urgente' },
  proxima:    { type: 'warm-gray', label: 'Próxima' },
  futura:     { type: 'blue',      label: 'En tiempo' },
  completada: { type: 'green',     label: 'Completada' },
};

const urgenciaBorder = {
  urgente: '#da1e28',
  proxima: '#f1c21b',
  futura:  '#0f62fe',
};

const urgenciaUrgentColor = {
  urgente: '#da1e28',
  proxima: '#525252',
  futura:  '#525252',
};

const getHealthConfig = (score) => {
  if (score >= 90) return { color: '#24a148', label: 'Excelente situación' };
  if (score >= 70) return { color: '#0f62fe', label: 'Bajo control' };
  if (score >= 50) return { color: '#f1c21b', label: 'Atención recomendada' };
  return { color: '#da1e28', label: 'Acción requerida' };
};

const fmt = (dateStr) =>
  new Date(dateStr + 'T12:00:00').toLocaleDateString('es-MX', {
    day: 'numeric', month: 'long',
  });

export default function Dashboard() {
  const navigate = useNavigate();

  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
  const nombre = usuario.nombre.split(' ')[0];

  const pendientes = obligaciones.filter(o => o.urgencia !== 'completada').slice(0, 3);
  const alertaActiva = alertas.find(a => !a.leida);
  const { color: hColor, label: hLabel } = getHealthConfig(usuario.healthScore);

  return (
    <div className="page">

      {/* A. Header */}
      <div className="page-header">
        <h1 style={{ fontSize: '28px', fontWeight: 300, margin: '0 0 6px', color: '#161616' }}>
          {saludo}, {nombre}.
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#525252' }}>
          <CheckmarkFilled size={16} style={{ color: '#24a148' }} />
          Tu situación fiscal está al corriente.
        </div>
      </div>

      <Grid fullWidth condensed>

        {/* B. Health Score */}
        <Column lg={5} md={4} sm={4} style={{ marginBottom: '16px' }}>
          <Tile style={{ padding: '24px', height: '100%' }}>
            <p className="section-label">Tu salud fiscal</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
              <div className="health-score-circle" style={{ borderColor: hColor }}>
                <span style={{ fontSize: '30px', fontWeight: 600, color: hColor, lineHeight: 1 }}>
                  {usuario.healthScore}
                </span>
                <span style={{ fontSize: '11px', color: '#8d8d8d' }}>/ 100</span>
              </div>
              <div>
                <p style={{ fontSize: '16px', fontWeight: 500, color: '#161616', marginBottom: '4px' }}>
                  {hLabel}
                </p>
                <p style={{ fontSize: '12px', color: '#525252', lineHeight: 1.4 }}>
                  2 obligaciones próximas · 1 alerta activa
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { ok: true,  txt: 'Al corriente con el SAT' },
                { ok: true,  txt: 'Declaraciones presentadas' },
                { ok: false, txt: '1 documento por actualizar' },
              ].map(({ ok, txt }) => (
                <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#161616' }}>
                  {ok
                    ? <CheckmarkFilled size={16} style={{ color: '#24a148', flexShrink: 0 }} />
                    : <WarningFilled   size={16} style={{ color: '#f1c21b', flexShrink: 0 }} />
                  }
                  {txt}
                </div>
              ))}
            </div>
          </Tile>
        </Column>

        {/* C. Próximas obligaciones */}
        <Column lg={11} md={4} sm={4} style={{ marginBottom: '16px' }}>
          <Tile style={{ padding: '24px', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
              <p className="section-label" style={{ margin: 0 }}>Próximas obligaciones</p>
              <Button kind="ghost" size="sm" onClick={() => navigate('/obligaciones')} style={{ padding: '0 8px' }}>
                Ver todas <ArrowRight size={14} />
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {pendientes.map(ob => (
                <div
                  key={ob.id}
                  className={`card-row card-row--${ob.urgencia}`}
                  onClick={() => navigate(`/obligaciones/${ob.id}`)}
                >
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: '14px', fontWeight: 500, margin: '0 0 2px', color: '#161616' }}>
                      {ob.nombre}
                    </p>
                    <p style={{ fontSize: '12px', color: '#525252', margin: 0 }}>
                      {ob.descripcion}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '12px', color: '#525252', margin: '0 0 2px' }}>{fmt(ob.fechaLimite)}</p>
                      <p style={{ fontSize: '11px', fontWeight: 600, color: urgenciaUrgentColor[ob.urgencia], margin: 0 }}>
                        En {ob.diasRestantes} días
                      </p>
                    </div>
                    <Tag type={urgenciaTag[ob.urgencia].type} size="sm">
                      {urgenciaTag[ob.urgencia].label}
                    </Tag>
                  </div>
                </div>
              ))}
            </div>
          </Tile>
        </Column>

        {/* D. Alerta prioritaria */}
        <Column lg={16} md={8} sm={4} style={{ marginBottom: '16px' }}>
          {alertaActiva ? (
            <div className="alert-banner alert-banner--atencion">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1 }}>
                <WarningFilled size={20} style={{ color: '#f1c21b', flexShrink: 0, marginTop: '1px' }} />
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 3px', color: '#161616' }}>
                    Atención recomendada
                  </p>
                  <p style={{ fontSize: '13px', color: '#525252', margin: 0 }}>
                    {alertaActiva.titulo} — {alertaActiva.resumen}
                  </p>
                </div>
              </div>
              <Button
                kind="ghost"
                size="sm"
                onClick={() => navigate(`/alertas/${alertaActiva.id}`)}
                style={{ flexShrink: 0 }}
              >
                Ver qué hacer <ArrowRight size={14} />
              </Button>
            </div>
          ) : (
            <div className="alert-banner alert-banner--ok">
              <CheckmarkFilled size={20} style={{ color: '#24a148' }} />
              <p style={{ fontSize: '14px', color: '#161616', margin: 0 }}>
                <strong>Sin alertas activas.</strong>{' '}
                Todo en orden — no hay inconsistencias en tu situación fiscal.
              </p>
            </div>
          )}
        </Column>

        {/* E. Régimen */}
        <Column lg={5} md={4} sm={4} style={{ marginBottom: '16px' }}>
          <Tile style={{ padding: '24px' }}>
            <p className="section-label">Tu régimen fiscal</p>
            <p style={{ fontSize: '22px', fontWeight: 600, color: '#161616', margin: '0 0 4px' }}>
              {usuario.regimen}
            </p>
            <p style={{ fontSize: '13px', color: '#525252', margin: '0 0 12px' }}>
              {usuario.regimenNombre}
            </p>
            <p style={{ fontSize: '13px', color: '#525252', lineHeight: 1.5, margin: '0 0 16px' }}>
              Diseñado para personas físicas con ingresos propios y actividad económica independiente.
              Ofrece tasas reducidas y trámites simplificados.
            </p>
            <Button kind="ghost" size="sm" onClick={() => navigate('/ayuda')} style={{ padding: 0 }}>
              ¿Qué significa esto? <ArrowRight size={14} />
            </Button>
          </Tile>
        </Column>

        {/* F. Acciones rápidas */}
        <Column lg={11} md={4} sm={4} style={{ marginBottom: '16px' }}>
          <Tile style={{ padding: '24px' }}>
            <p className="section-label">Acciones rápidas</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { label: 'Ver obligaciones', sub: '2 pendientes',  path: '/obligaciones', Icon: DocumentMultiple_01 },
                { label: 'Ver calendario',   sub: '3 eventos',     path: '/calendario',   Icon: CalendarHeatMap },
                { label: 'Ver alertas',      sub: '1 activa',      path: '/alertas',      Icon: Notification },
                { label: 'Mis documentos',   sub: '4 archivos',    path: '/documentos',   Icon: DocumentMultiple_01 },
              ].map(({ label, sub, path, Icon }) => (
                <ClickableTile
                  key={path}
                  onClick={() => navigate(path)}
                  style={{ padding: '16px 14px' }}
                >
                  <Icon size={22} style={{ color: '#0f62fe', marginBottom: '8px' }} />
                  <p style={{ fontSize: '13px', fontWeight: 500, color: '#161616', margin: '0 0 3px' }}>
                    {label}
                  </p>
                  <p style={{ fontSize: '11px', color: '#525252', margin: 0 }}>{sub}</p>
                </ClickableTile>
              ))}
            </div>
          </Tile>
        </Column>

      </Grid>
    </div>
  );
}
