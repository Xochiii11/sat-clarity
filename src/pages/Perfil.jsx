import { useState } from 'react';
import {
  Tabs, TabList, Tab, TabPanels, TabPanel,
  Toggle, Button, Tile,
} from '@carbon/react';
import { CheckmarkFilled, Renew, WarningFilled } from '@carbon/icons-react';
import { usuario } from '../data/mock';

const syncHistory = [
  { fecha: '18 may, 08:32',  ok: true },
  { fecha: '17 may, 08:30',  ok: true },
  { fecha: '16 may, 08:31',  ok: false, error: 'Portal SAT sin servicio' },
  { fecha: '15 may, 08:29',  ok: true },
  { fecha: '14 may, 09:01',  ok: true },
];

function DatoFiscal({ label, value, highlight }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      padding: '12px 0',
      borderBottom: '1px solid #f4f4f4',
      fontSize: '14px',
    }}>
      <span style={{ color: '#525252' }}>{label}</span>
      <span style={{
        color: highlight ? '#24a148' : '#161616',
        fontWeight: 500,
        textAlign: 'right',
        maxWidth: '260px',
      }}>
        {value}
      </span>
    </div>
  );
}

export default function Perfil() {
  const [notifVencimiento, setNotifVencimiento] = useState(true);
  const [notifInconsistencias, setNotifInconsistencias] = useState(true);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifMensual, setNotifMensual] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 2000);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Mi perfil</h1>
        <p className="page-subtitle">Configuración y datos de tu cuenta fiscal</p>
      </div>

      <Tabs>
        <TabList aria-label="Secciones del perfil">
          <Tab>Perfil fiscal</Tab>
          <Tab>Configuración</Tab>
          <Tab>Sincronización SAT</Tab>
        </TabList>

        <TabPanels>

          {/* Perfil fiscal */}
          <TabPanel>
            <div style={{ maxWidth: '580px', marginTop: '24px' }}>
              <Tile style={{ padding: '24px' }}>
                <p className="section-label">Datos fiscales</p>
                <DatoFiscal label="Nombre completo"    value={usuario.nombre} />
                <DatoFiscal label="RFC"                value={usuario.rfc} />
                <DatoFiscal label="Régimen fiscal"     value={`${usuario.regimen} — ${usuario.regimenNombre}`} />
                <DatoFiscal label="Actividad económica" value={usuario.actividad} />
                <DatoFiscal label="Correo electrónico" value={usuario.email} />
                <DatoFiscal label="Estatus SAT"        value="✓ Al corriente" highlight />
              </Tile>

              <div style={{ marginTop: '16px' }}>
                <Tile style={{ padding: '20px 24px' }}>
                  <p className="section-label">¿Por qué me aplica el RESICO?</p>
                  <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6, margin: 0 }}>
                    Eres persona física con ingresos propios de actividad económica.
                    El RESICO simplifica tus obligaciones con tasas reducidas y declaraciones
                    mensuales más sencillas, diseñadas para contribuyentes como tú.
                  </p>
                </Tile>
              </div>

              <Button kind="ghost" size="sm" style={{ marginTop: '16px' }}>
                Reportar un error en mis datos
              </Button>
            </div>
          </TabPanel>

          {/* Configuración */}
          <TabPanel>
            <div style={{ maxWidth: '580px', marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

              <Tile style={{ padding: '24px' }}>
                <p className="section-label">Notificaciones</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { id: 'venc', label: 'Alertas de vencimiento', sub: 'Avisa antes de que venzan tus obligaciones', val: notifVencimiento, set: setNotifVencimiento },
                    { id: 'inc',  label: 'Alertas de inconsistencias', sub: 'Detecta problemas en tu situación fiscal', val: notifInconsistencias, set: setNotifInconsistencias },
                    { id: 'email',label: 'Resumen por correo', sub: 'Resumen mensual de tu situación fiscal', val: notifEmail, set: setNotifEmail },
                    { id: 'mens', label: 'Recordatorios mensuales', sub: 'Recordatorio general cada mes', val: notifMensual, set: setNotifMensual },
                  ].map(({ id, label, sub, val, set }) => (
                    <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                      <div>
                        <p style={{ fontSize: '14px', color: '#161616', margin: '0 0 2px' }}>{label}</p>
                        <p style={{ fontSize: '12px', color: '#525252', margin: 0 }}>{sub}</p>
                      </div>
                      <Toggle
                        id={`toggle-${id}`}
                        toggled={val}
                        onToggle={v => set(v)}
                        size="sm"
                        hideLabel
                        labelA=""
                        labelB=""
                      />
                    </div>
                  ))}
                </div>
              </Tile>

              <Tile style={{ padding: '24px' }}>
                <p className="section-label">Seguridad</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['Cambiar contraseña', 'Cerrar sesión en todos los dispositivos'].map(label => (
                    <button key={label} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '12px 0',
                      background: 'none', border: 'none',
                      borderBottom: '1px solid #f4f4f4',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: '#0f62fe',
                      width: '100%',
                    }}>
                      {label}
                      <span>→</span>
                    </button>
                  ))}
                </div>
              </Tile>

              <Button onClick={handleSave}>
                {saved ? '✓ Cambios guardados' : 'Guardar cambios'}
              </Button>
            </div>
          </TabPanel>

          {/* Sincronización */}
          <TabPanel>
            <div style={{ maxWidth: '580px', marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

              <Tile style={{ padding: '24px' }}>
                <p className="section-label">Estado actual</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <CheckmarkFilled size={22} style={{ color: '#24a148' }} />
                  <span style={{ fontSize: '16px', fontWeight: 500, color: '#161616' }}>
                    Conectado al SAT
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: '#525252', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span>Última actualización: <strong style={{ color: '#161616' }}>Hoy, 08:32 AM</strong></span>
                  <span>Próxima actualización: <strong style={{ color: '#161616' }}>Hoy, 20:32 PM (automática)</strong></span>
                </div>
              </Tile>

              <Tile style={{ padding: '24px' }}>
                <p className="section-label">¿Qué sincronizamos?</p>
                {[
                  'Obligaciones fiscales vigentes',
                  'Estado de declaraciones',
                  'Documentos disponibles',
                  'Alertas del SAT',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontSize: '14px', color: '#161616' }}>
                    <CheckmarkFilled size={16} style={{ color: '#24a148', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </Tile>

              <Button
                kind="secondary"
                renderIcon={Renew}
                onClick={handleSync}
                disabled={syncing}
              >
                {syncing ? 'Sincronizando...' : 'Sincronizar ahora'}
              </Button>

              <Tile style={{ padding: '24px' }}>
                <p className="section-label">Historial reciente</p>
                {syncHistory.map((s, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 0',
                    borderBottom: i < syncHistory.length - 1 ? '1px solid #f4f4f4' : 'none',
                    fontSize: '13px',
                  }}>
                    {s.ok
                      ? <CheckmarkFilled size={16} style={{ color: '#24a148' }} />
                      : <WarningFilled size={16} style={{ color: '#da1e28' }} />
                    }
                    <span style={{ color: '#161616' }}>{s.fecha}</span>
                    {!s.ok && <span style={{ color: '#da1e28', fontSize: '12px' }}>— {s.error}</span>}
                    {s.ok && <span style={{ color: '#24a148', fontSize: '12px' }}>— Exitosa</span>}
                  </div>
                ))}
              </Tile>
            </div>
          </TabPanel>

        </TabPanels>
      </Tabs>
    </div>
  );
}
