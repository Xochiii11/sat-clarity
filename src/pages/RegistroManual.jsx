import { useState } from 'react';
import { Button, TextInput, Select, SelectItem, InlineNotification } from '@carbon/react';
import { Save, Add } from '@carbon/icons-react';

function guardarRegistro(r) {
  const prev = JSON.parse(localStorage.getItem('amoxkin_registros') || '[]');
  localStorage.setItem('amoxkin_registros', JSON.stringify([...prev, r]));
}

const TIPOS = ['INGRESO', 'EGRESO', 'IOT-STREAM', 'AUDITADO'];
const ESTADOS = ['NO RELACIONADA', 'RELACIONADA', 'MONITOREADO', 'PENDIENTE'];

export default function RegistroManual() {
  const [form, setForm] = useState({ folio: '', rfc: '', monto: '', tipo: 'INGRESO', estado: 'NO RELACIONADA' });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.folio.trim()) { setError('El Folio Fiscal es obligatorio.'); return; }
    const monto = parseFloat(form.monto);
    if (isNaN(monto) || monto < 0) { setError('Ingresa un monto válido.'); return; }

    guardarRegistro({
      id: `MAN-${Date.now()}`,
      folio: form.folio.trim().toUpperCase(),
      fecha: new Date().toISOString().split('T')[0],
      rfc: form.rfc.trim().toUpperCase(),
      monto,
      tipo: form.tipo,
      estado: form.estado,
    });

    setForm({ folio: '', rfc: '', monto: '', tipo: 'INGRESO', estado: 'NO RELACIONADA' });
    setError('');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Registro Manual</h1>
        <p className="page-subtitle">Entrada directa de comprobantes fiscales</p>
      </div>

      {saved && (
        <InlineNotification
          kind="success"
          title="Registro guardado"
          subtitle="El comprobante fue añadido a la base de datos."
          style={{ marginBottom: 24 }}
        />
      )}
      {error && (
        <InlineNotification
          kind="error"
          title="Error"
          subtitle={error}
          style={{ marginBottom: 24 }}
        />
      )}

      <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '36px', maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <TextInput
              id="rm-folio"
              labelText="Folio Fiscal / UUID"
              value={form.folio}
              onChange={set('folio')}
              placeholder="ABCD-1234-XYZ"
              size="lg"
            />
            <TextInput
              id="rm-rfc"
              labelText="RFC Asociado"
              value={form.rfc}
              onChange={set('rfc')}
              placeholder="XAXX010101000"
              size="lg"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '28px' }}>
            <TextInput
              id="rm-monto"
              labelText="Monto ($)"
              type="number"
              min="0"
              step="0.01"
              value={form.monto}
              onChange={set('monto')}
              placeholder="0.00"
              size="lg"
            />
            <Select id="rm-tipo" labelText="Tipo" value={form.tipo} onChange={set('tipo')} size="lg">
              {TIPOS.map(t => <SelectItem key={t} value={t} text={t} />)}
            </Select>
            <Select id="rm-estado" labelText="Estado" value={form.estado} onChange={set('estado')} size="lg">
              {ESTADOS.map(s => <SelectItem key={s} value={s} text={s} />)}
            </Select>
          </div>

          <Button type="submit" renderIcon={Save} size="lg">
            Guardar Registro
          </Button>
        </form>
      </div>

      <div style={{ marginTop: '32px', padding: '20px', background: '#f4f4f4', maxWidth: '600px' }}>
        <p style={{ margin: 0, fontSize: '13px', color: '#525252', lineHeight: 1.6 }}>
          <strong>Tip:</strong> Los registros guardados aquí aparecen en la sección <em>Base de Datos</em>.
          Para importar múltiples registros desde un archivo, usa la pestaña <em>Auditoría</em>.
        </p>
      </div>
    </div>
  );
}
