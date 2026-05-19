import { useState } from 'react';
import {
  Button, TextInput, Dropdown,
  ProgressIndicator, ProgressStep,
} from '@carbon/react';
import { CheckmarkFilled, Renew } from '@carbon/icons-react';
import AmoxkinLogo from '../components/AmoxkinLogo';

const REGIMENES = [
  { id: 'resico', text: 'RESICO — Régimen Simplificado de Confianza' },
  { id: 'rif',    text: 'RIF — Régimen de Incorporación Fiscal' },
  { id: 'aep',    text: 'Actividades Empresariales y Profesionales' },
  { id: 'arr',    text: 'Arrendamiento de Bienes Inmuebles' },
  { id: 'sal',    text: 'Sueldos y Salarios' },
  { id: 'ns',     text: 'No sé cuál es mi régimen' },
];

const SYNC_STEPS = [
  { label: 'Verificando tu RFC',        delay: 0 },
  { label: 'Identificando régimen',      delay: 600 },
  { label: 'Cargando obligaciones',      delay: 1200 },
  { label: 'Revisando declaraciones',    delay: 1900 },
  { label: 'Verificando alertas',        delay: 2500 },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [rfc, setRfc] = useState('');
  const [regimen, setRegimen] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(false);
  const [syncStep, setSyncStep] = useState(-1);

  const handleSync = () => {
    setSyncing(true);
    SYNC_STEPS.forEach((s, i) => {
      setTimeout(() => setSyncStep(i), s.delay);
    });
    setTimeout(() => {
      setSyncing(false);
      setSyncDone(true);
    }, 3200);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f0f4ff 0%, #f4f4f4 100%)',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '500px' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <AmoxkinLogo size="md" showTagline />
        </div>

        <div style={{ marginBottom: '28px' }}>
          <ProgressIndicator currentIndex={step} spaceEqually>
            <ProgressStep label="Bienvenida" />
            <ProgressStep label="Tus datos" />
            <ProgressStep label="Sincronización" />
          </ProgressIndicator>
        </div>

        <div style={{
          background: '#fff',
          border: '1px solid #e0e0e0',
          padding: '40px 36px',
          boxShadow: '0 2px 12px rgba(27,58,107,0.07)',
        }}>

          {step === 0 && (
            <div>
              <h2 style={{ fontSize: '22px', fontWeight: 300, marginBottom: '8px', color: '#161616' }}>
                Hola, bienvenido a amoxkin.
              </h2>
              <p style={{ color: '#525252', fontSize: '14px', lineHeight: 1.6, marginBottom: '28px' }}>
                Te ayudaremos a entender tu situación fiscal de forma simple,
                clara y sin términos complicados.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '28px' }}>
                {[
                  { icon: '📋', label: 'Qué debes hacer' },
                  { icon: '📅', label: 'Cuándo actuar' },
                  { icon: '⚡', label: 'Riesgos claros' },
                ].map(({ icon, label }) => (
                  <div key={label} style={{
                    padding: '16px 12px',
                    background: '#f4f4f4',
                    borderRadius: '2px',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '26px', marginBottom: '8px' }}>{icon}</div>
                    <p style={{ fontSize: '12px', color: '#525252', margin: 0, lineHeight: 1.3 }}>{label}</p>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: '13px', color: '#6f6f6f', marginBottom: '24px' }}>
                Solo 2 pasos para empezar.
              </p>

              <Button onClick={() => setStep(1)} size="lg" style={{ width: '100%', background: '#1B3A6B' }}>
                Comenzar configuración
              </Button>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 400, marginBottom: '6px', color: '#161616' }}>
                Tu información fiscal
              </h2>
              <p style={{ color: '#525252', fontSize: '13px', marginBottom: '24px' }}>
                Solo necesitamos 2 datos para encontrar tu situación fiscal.
              </p>

              <div style={{ marginBottom: '20px' }}>
                <TextInput
                  id="ob-rfc"
                  labelText="Tu RFC"
                  value={rfc}
                  onChange={e => setRfc(e.target.value.toUpperCase())}
                  placeholder="ABCD123456XYZ"
                  helperText="13 caracteres — lo encuentras en tu constancia fiscal"
                  maxLength={13}
                  size="lg"
                />
              </div>

              <div style={{ marginBottom: '28px' }}>
                <Dropdown
                  id="ob-regimen"
                  titleText="Tu régimen fiscal"
                  label="Selecciona tu régimen..."
                  items={REGIMENES}
                  itemToString={item => item ? item.text : ''}
                  onChange={({ selectedItem }) => setRegimen(selectedItem)}
                  helperText="Si no lo sabes, selecciona la última opción y lo buscamos por ti"
                  size="lg"
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <Button kind="secondary" onClick={() => setStep(0)} size="lg">
                  Atrás
                </Button>
                <Button
                  onClick={() => setStep(2)}
                  disabled={!rfc || !regimen}
                  size="lg"
                  style={{ flex: 1, background: '#1B3A6B' }}
                >
                  Continuar →
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 400, marginBottom: '6px', color: '#161616' }}>
                Conectando con el SAT
              </h2>

              {!syncing && !syncDone && (
                <>
                  <p style={{ color: '#525252', fontSize: '13px', marginBottom: '24px', lineHeight: 1.5 }}>
                    Vamos a buscar tu información fiscal en el SAT.
                    Esto toma menos de 30 segundos.
                  </p>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <Button kind="secondary" onClick={() => setStep(1)} size="lg">
                      Atrás
                    </Button>
                    <Button onClick={handleSync} size="lg" style={{ flex: 1, background: '#1B3A6B' }}>
                      Conectar con el SAT
                    </Button>
                  </div>
                </>
              )}

              {(syncing || syncDone) && !syncDone && (
                <div>
                  <div style={{ marginBottom: '24px' }}>
                    {SYNC_STEPS.map((s, i) => {
                      const done = i <= syncStep;
                      const active = i === syncStep + 1;
                      return (
                        <div key={s.label} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          marginBottom: '14px',
                          opacity: done || active ? 1 : 0.4,
                        }}>
                          {done ? (
                            <CheckmarkFilled size={18} style={{ color: '#24a148', flexShrink: 0 }} />
                          ) : (
                            <Renew
                              size={18}
                              className={active ? 'spinning' : ''}
                              style={{ color: active ? '#1B3A6B' : '#8d8d8d', flexShrink: 0 }}
                            />
                          )}
                          <span style={{
                            fontSize: '13px',
                            color: done ? '#161616' : active ? '#1B3A6B' : '#8d8d8d',
                          }}>
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p style={{ fontSize: '12px', color: '#8d8d8d' }}>
                    No cierres esta ventana...
                  </p>
                </div>
              )}

              {syncDone && (
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 16px',
                    background: '#defbe6',
                    borderRadius: '2px',
                    marginBottom: '20px',
                  }}>
                    <CheckmarkFilled size={20} style={{ color: '#24a148' }} />
                    <span style={{ fontWeight: 600, color: '#161616' }}>¡Todo listo!</span>
                  </div>

                  <div style={{
                    background: '#f4f4f4',
                    padding: '16px',
                    borderRadius: '2px',
                    marginBottom: '24px',
                  }}>
                    {[
                      ['RFC', rfc || 'GALA850312XYZ'],
                      ['Régimen', 'RESICO — Régimen Simplificado de Confianza'],
                      ['Estatus', '✓ Al corriente'],
                    ].map(([k, v]) => (
                      <div key={k} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                        padding: '6px 0',
                        borderBottom: '1px solid #e0e0e0',
                      }}>
                        <span style={{ color: '#525252' }}>{k}</span>
                        <span style={{ color: k === 'Estatus' ? '#24a148' : '#161616', fontWeight: 500 }}>{v}</span>
                      </div>
                    ))}
                  </div>

                  <Button onClick={onComplete} size="lg" style={{ width: '100%', background: '#1B3A6B' }}>
                    Ver mi dashboard
                  </Button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
