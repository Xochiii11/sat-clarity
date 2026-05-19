import { useState, useEffect, useRef } from 'react';
import { Button, TextInput, Tag } from '@carbon/react';
import { Wifi, WifiOff, Activity } from '@carbon/icons-react';

function guardarRegistro(r) {
  const prev = JSON.parse(localStorage.getItem('amoxkin_registros') || '[]');
  localStorage.setItem('amoxkin_registros', JSON.stringify([...prev, r]));
}

function PulsoIndicador({ activo }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      <span style={{
        width: '10px', height: '10px', borderRadius: '50%',
        background: activo ? '#24a148' : '#8d8d8d',
        boxShadow: activo ? '0 0 0 3px rgba(36,161,72,0.2)' : 'none',
        animation: activo ? 'pulse 1.5s infinite' : 'none',
        display: 'inline-block',
      }} />
      <span style={{ fontSize: '12px', color: activo ? '#24a148' : '#8d8d8d', fontWeight: 600 }}>
        {activo ? 'ACTIVO' : 'EN ESPERA'}
      </span>
    </span>
  );
}

export default function IoTMonitor() {
  const [dispositivo, setDispositivo] = useState('ESP32_TESH_01');
  const [valor, setValor] = useState('');
  const [pulsos, setPulsos] = useState([]);
  const [sincronizando, setSincronizando] = useState(false);
  const [simulando, setSimulando] = useState(false);
  const simRef = useRef(null);

  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem('amoxkin_iot_pulsos') || '[]');
    setPulsos(guardados);
  }, []);

  useEffect(() => {
    return () => { if (simRef.current) clearInterval(simRef.current); };
  }, []);

  const sincronizar = (val, dev) => {
    const monto = parseFloat(val || valor);
    const dev_ = dev || dispositivo;
    if (isNaN(monto) || monto <= 0) return;

    setSincronizando(true);
    const id = `IOT-${Date.now().toString().slice(-6)}`;
    const nuevo = {
      id,
      dispositivo: dev_,
      valor: monto,
      timestamp: new Date().toLocaleTimeString('es-MX'),
      fecha: new Date().toISOString().split('T')[0],
    };

    setPulsos(prev => {
      const actualizado = [nuevo, ...prev].slice(0, 50);
      localStorage.setItem('amoxkin_iot_pulsos', JSON.stringify(actualizado));
      return actualizado;
    });

    guardarRegistro({
      id,
      folio: id,
      fecha: nuevo.fecha,
      rfc: dev_,
      monto,
      tipo: 'IOT-STREAM',
      estado: 'MONITOREADO',
    });

    setValor('');
    setTimeout(() => setSincronizando(false), 600);
  };

  const toggleSimulacion = () => {
    if (simulando) {
      clearInterval(simRef.current);
      setSimulando(false);
    } else {
      setSimulando(true);
      simRef.current = setInterval(() => {
        const val = (Math.random() * 9000 + 500).toFixed(2);
        const devs = ['ESP32_TESH_01', 'ESP32_TESH_02', 'SENSOR_A3', 'GATEWAY_MX'];
        sincronizar(val, devs[Math.floor(Math.random() * devs.length)]);
      }, 2000);
    }
  };

  const limpiar = () => {
    localStorage.removeItem('amoxkin_iot_pulsos');
    setPulsos([]);
  };

  const total = pulsos.reduce((s, p) => s + (p.valor || 0), 0);
  const max = Math.max(...pulsos.map(p => p.valor || 0), 1);

  return (
    <div className="page">
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>

      <div className="page-header">
        <h1 className="page-title">Monitoreo IoT</h1>
        <p className="page-subtitle">Recepción de paquetes en tiempo real — protocolo HTTP/MQTT simulado</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>

        <div>
          <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '24px', marginBottom: '16px' }}>
            <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: 0, fontSize: '14px', color: '#161616' }}>Sincronización Manual</h4>
              <PulsoIndicador activo={sincronizando} />
            </div>

            <TextInput
              id="iot-dev"
              labelText="ID Dispositivo"
              value={dispositivo}
              onChange={e => setDispositivo(e.target.value)}
              size="lg"
              style={{ marginBottom: '16px' }}
            />
            <TextInput
              id="iot-val"
              labelText="Valor Detectado ($)"
              type="number"
              min="0"
              step="0.01"
              value={valor}
              onChange={e => setValor(e.target.value)}
              placeholder="0.00"
              size="lg"
              style={{ marginBottom: '20px' }}
            />
            <Button
              onClick={() => sincronizar()}
              disabled={!valor || sincronizando}
              renderIcon={Wifi}
              style={{ width: '100%' }}
            >
              {sincronizando ? 'Sincronizando...' : 'Sincronizar Pulso IoT'}
            </Button>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '24px' }}>
            <h4 style={{ margin: '0 0 16px', fontSize: '14px', color: '#161616' }}>Simulación Automática</h4>
            <p style={{ fontSize: '12px', color: '#525252', marginBottom: '16px', lineHeight: 1.5 }}>
              Genera pulsos aleatorios cada 2 segundos desde múltiples dispositivos.
            </p>
            <Button
              kind={simulando ? 'danger' : 'secondary'}
              onClick={toggleSimulacion}
              renderIcon={simulando ? WifiOff : Activity}
              style={{ width: '100%' }}
            >
              {simulando ? 'Detener Simulación' : 'Iniciar Simulación'}
            </Button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
            <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 300, color: '#1B3A6B' }}>{pulsos.length}</div>
              <div style={{ fontSize: '11px', color: '#525252', marginTop: '4px' }}>Pulsos recibidos</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 300, color: '#24a148' }}>
                ${total.toLocaleString('es-MX', { maximumFractionDigits: 0 })}
              </div>
              <div style={{ fontSize: '11px', color: '#525252', marginTop: '4px' }}>Total acumulado</div>
            </div>
          </div>
        </div>

        <div>
          <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h4 style={{ margin: 0, fontSize: '14px', color: '#161616' }}>
                Stream de Pulsos {simulando && <Tag type="green" style={{ marginLeft: 8 }}>EN VIVO</Tag>}
              </h4>
              {pulsos.length > 0 && (
                <button onClick={limpiar} style={{ background: 'none', border: 'none', fontSize: '12px', color: '#da1e28', cursor: 'pointer' }}>
                  Limpiar
                </button>
              )}
            </div>

            {pulsos.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 24px', color: '#8d8d8d' }}>
                <WifiOff size={32} style={{ marginBottom: '12px', opacity: 0.4 }} />
                <p style={{ margin: 0, fontSize: '13px' }}>Sin pulsos recibidos. Envía uno manualmente o activa la simulación.</p>
              </div>
            ) : (
              <div style={{ maxHeight: '460px', overflowY: 'auto' }}>
                {pulsos.map((p, i) => (
                  <div key={p.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 0',
                    borderBottom: '1px solid #f4f4f4',
                    opacity: i === 0 ? 1 : 0.85,
                  }}>
                    <div style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: i === 0 ? '#24a148' : '#6B7280',
                      flexShrink: 0,
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#161616', fontWeight: 600 }}>
                          {p.dispositivo}
                        </span>
                        <span style={{ fontSize: '11px', color: '#8d8d8d' }}>{p.timestamp}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ flex: 1, height: '4px', background: '#f4f4f4', borderRadius: '2px' }}>
                          <div style={{
                            width: `${(p.valor / max) * 100}%`,
                            height: '100%',
                            background: '#1B3A6B',
                            borderRadius: '2px',
                          }} />
                        </div>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#1B3A6B', minWidth: '80px', textAlign: 'right' }}>
                          ${p.valor.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
