import { useState } from 'react';
import {
  Tabs, TabList, Tab, TabPanels, TabPanel,
  Search, Accordion, AccordionItem, Button, Tile,
} from '@carbon/react';
import {
  DocumentMultiple_01, CalendarHeatMap, Notification,
  Help, Chat, Email,
} from '@carbon/icons-react';
import { faq, glosario } from '../data/mock';

const temasFrecuentes = [
  { icon: DocumentMultiple_01, label: 'Mis obligaciones',   desc: 'Qué debo pagar y cuándo' },
  { icon: CalendarHeatMap,     label: 'Fechas importantes', desc: 'Vencimientos y plazos' },
  { icon: Notification,        label: 'Alertas y avisos',   desc: 'Cómo interpretar alertas' },
  { icon: Help,                label: 'Glosario fiscal',    desc: 'Términos en lenguaje claro' },
];

export default function Ayuda() {
  const [searchFaq, setSearchFaq] = useState('');
  const [searchGlosario, setSearchGlosario] = useState('');

  const faqFiltrado = faq.filter(f =>
    f.pregunta.toLowerCase().includes(searchFaq.toLowerCase()) ||
    f.respuesta.toLowerCase().includes(searchFaq.toLowerCase())
  );

  const glosarioFiltrado = glosario.filter(g =>
    g.termino.toLowerCase().includes(searchGlosario.toLowerCase()) ||
    g.definicion.toLowerCase().includes(searchGlosario.toLowerCase())
  );

  const categoriasFaq = [...new Set(faqFiltrado.map(f => f.categoria))];
  const categoriasGlosario = [...new Set(glosarioFiltrado.map(g => g.categoria))].sort();

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Centro de ayuda</h1>
        <p className="page-subtitle">Resolvemos tus dudas fiscales en lenguaje claro</p>
      </div>

      <Tabs>
        <TabList aria-label="Secciones de ayuda">
          <Tab>Inicio</Tab>
          <Tab>Preguntas frecuentes</Tab>
          <Tab>Glosario fiscal</Tab>
          <Tab>Contacto</Tab>
        </TabList>

        <TabPanels>

          {/* Inicio */}
          <TabPanel>
            <div style={{ marginTop: '24px', maxWidth: '760px' }}>
              <p style={{ fontSize: '16px', color: '#525252', marginBottom: '24px', lineHeight: 1.6 }}>
                ¿En qué podemos ayudarte hoy?
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '32px' }}>
                {temasFrecuentes.map(({ icon: Icon, label, desc }) => (
                  <Tile key={label} style={{ padding: '20px', cursor: 'pointer', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <Icon size={24} style={{ color: '#0f62fe', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#161616', margin: '0 0 4px' }}>{label}</p>
                      <p style={{ fontSize: '12px', color: '#525252', margin: 0 }}>{desc}</p>
                    </div>
                  </Tile>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <p className="section-label">Accesos directos</p>
                {[
                  'Preguntas frecuentes sobre obligaciones',
                  'Glosario de términos SAT en lenguaje simple',
                  'Contactar soporte',
                ].map(item => (
                  <div key={item} style={{
                    padding: '12px 16px',
                    background: '#f4f4f4',
                    borderRadius: '2px',
                    fontSize: '14px',
                    color: '#0f62fe',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}>
                    {item} <span>→</span>
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>

          {/* FAQ */}
          <TabPanel>
            <div style={{ marginTop: '24px', maxWidth: '700px' }}>
              <div style={{ marginBottom: '20px' }}>
                <Search
                  id="faq-search"
                  labelText="Buscar pregunta"
                  placeholder="Busca una pregunta..."
                  value={searchFaq}
                  onChange={e => setSearchFaq(e.target.value)}
                />
              </div>

              {faqFiltrado.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state__icon">🔍</div>
                  <p style={{ fontWeight: 500, color: '#161616' }}>Sin resultados</p>
                  <p style={{ fontSize: '13px' }}>Intenta con otras palabras.</p>
                </div>
              ) : (
                categoriasFaq.map(cat => (
                  <div key={cat} style={{ marginBottom: '24px' }}>
                    <p className="section-label">{cat.toUpperCase()}</p>
                    <Accordion>
                      {faqFiltrado.filter(f => f.categoria === cat).map(f => (
                        <AccordionItem key={f.id} title={f.pregunta}>
                          <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6, margin: 0 }}>
                            {f.respuesta}
                          </p>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))
              )}
            </div>
          </TabPanel>

          {/* Glosario */}
          <TabPanel>
            <div style={{ marginTop: '24px', maxWidth: '700px' }}>
              <p style={{ fontSize: '14px', color: '#525252', marginBottom: '16px', lineHeight: 1.5 }}>
                Todos los términos del SAT explicados en lenguaje humano, sin tecnicismos.
              </p>
              <div style={{ marginBottom: '20px' }}>
                <Search
                  id="glosario-search"
                  labelText="Buscar término"
                  placeholder="Busca un término fiscal..."
                  value={searchGlosario}
                  onChange={e => setSearchGlosario(e.target.value)}
                />
              </div>

              {glosarioFiltrado.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state__icon">🔍</div>
                  <p style={{ fontWeight: 500, color: '#161616' }}>Término no encontrado</p>
                  <p style={{ fontSize: '13px' }}>Intenta con otras palabras.</p>
                </div>
              ) : (
                categoriasGlosario.map(cat => (
                  <div key={cat} style={{ marginBottom: '20px' }}>
                    <p className="section-label">{cat}</p>
                    {glosarioFiltrado.filter(g => g.categoria === cat).map(g => (
                      <div key={g.termino} style={{
                        padding: '16px',
                        background: '#fff',
                        border: '1px solid #e0e0e0',
                        borderRadius: '2px',
                        marginBottom: '8px',
                      }}>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#161616', margin: '0 0 6px' }}>
                          {g.termino}
                        </p>
                        <p style={{ fontSize: '13px', color: '#525252', margin: 0, lineHeight: 1.6 }}>
                          {g.definicion}
                        </p>
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
          </TabPanel>

          {/* Contacto */}
          <TabPanel>
            <div style={{ marginTop: '24px', maxWidth: '580px' }}>
              <p style={{ fontSize: '15px', color: '#525252', marginBottom: '24px', lineHeight: 1.6 }}>
                ¿No encontraste lo que buscabas? Estamos aquí para ayudarte.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

                <Tile style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <Chat size={28} style={{ color: '#0f62fe', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '15px', fontWeight: 600, color: '#161616', margin: '0 0 4px' }}>
                        Chat en línea
                      </p>
                      <p style={{ fontSize: '13px', color: '#525252', margin: '0 0 4px' }}>
                        Tiempo de respuesta: menos de 5 minutos
                      </p>
                      <p style={{ fontSize: '13px', color: '#525252', margin: '0 0 16px' }}>
                        Disponible: Lun–Vie 9:00–18:00 CST
                      </p>
                      <Button size="sm">Iniciar chat →</Button>
                    </div>
                  </div>
                </Tile>

                <Tile style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <Email size={28} style={{ color: '#0f62fe', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '15px', fontWeight: 600, color: '#161616', margin: '0 0 4px' }}>
                        Correo electrónico
                      </p>
                      <p style={{ fontSize: '13px', color: '#525252', margin: '0 0 16px' }}>
                        Respondemos en menos de 24 horas hábiles
                      </p>
                      <Button kind="secondary" size="sm">Enviar mensaje →</Button>
                    </div>
                  </div>
                </Tile>

              </div>

              <p style={{ fontSize: '13px', color: '#8d8d8d', marginTop: '24px', lineHeight: 1.5 }}>
                Antes de escribirnos, ¿revisaste las{' '}
                <span style={{ color: '#0f62fe', cursor: 'pointer' }}>preguntas frecuentes</span>?
                {' '}Muchas dudas se resuelven en segundos.
              </p>
            </div>
          </TabPanel>

        </TabPanels>
      </Tabs>
    </div>
  );
}
