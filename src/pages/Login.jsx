import { useState } from 'react';
import { TextInput, PasswordInput, Button, Link } from '@carbon/react';
import AmoxkinLogo from '../components/AmoxkinLogo';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 900);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f0f4ff 0%, #f4f4f4 100%)',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>

        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <AmoxkinLogo size="lg" showTagline />
        </div>

        <div style={{
          background: '#fff',
          border: '1px solid #e0e0e0',
          padding: '40px 36px',
          boxShadow: '0 2px 12px rgba(27,58,107,0.07)',
        }}>
          <p style={{ fontSize: '15px', color: '#525252', fontWeight: 300, margin: '0 0 28px', textAlign: 'center' }}>
            Tu situación fiscal, clara.
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <TextInput
                id="login-email"
                labelText="Correo electrónico"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                required
                size="lg"
              />
            </div>

            <div style={{ marginBottom: '28px' }}>
              <PasswordInput
                id="login-password"
                labelText="Contraseña"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                size="lg"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              style={{ width: '100%', background: '#1B3A6B' }}
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Entrar a mi cuenta'}
            </Button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <Link href="#" style={{ fontSize: '14px' }}>
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#525252' }}>
          ¿Primera vez?{' '}
          <Link href="#" style={{ fontWeight: 600 }}>Crea tu cuenta</Link>
        </p>

        <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '11px', color: '#8d8d8d' }}>
          Hackathon TESH 2026 · Demo — cualquier credencial funciona.
        </p>
      </div>
    </div>
  );
}
