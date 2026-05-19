import { useNavigate, useLocation } from 'react-router-dom';
import {
  Header,
  HeaderContainer,
  HeaderMenuButton,
  HeaderName,
  SideNav,
  SideNavItems,
  SideNavLink,
  SideNavDivider,
  Theme,
} from '@carbon/react';
import {
  Dashboard,
  CalendarHeatMap,
  Notification,
  DocumentMultiple_01,
  UserProfile,
  Help,
  Logout,
  Renew,
  Search,
  Add,
  DataBase,
  Wifi,
} from '@carbon/icons-react';
import { alertas } from '../data/mock';

const navSAT = [
  { path: '/dashboard',    label: 'Dashboard',    Icon: Dashboard },
  { path: '/obligaciones', label: 'Obligaciones', Icon: DocumentMultiple_01 },
  { path: '/calendario',   label: 'Calendario',   Icon: CalendarHeatMap },
  { path: '/documentos',   label: 'Documentos',   Icon: DocumentMultiple_01 },
  { path: '/alertas',      label: 'Alertas',      Icon: Notification },
  { path: '/perfil',       label: 'Perfil',       Icon: UserProfile },
];

const navAmoxkin = [
  { path: '/auditoria',   label: 'Auditoría',      Icon: Search },
  { path: '/registro',    label: 'Registro Manual', Icon: Add },
  { path: '/datos',       label: 'Base de Datos',   Icon: DataBase },
  { path: '/iot',         label: 'IoT Monitor',     Icon: Wifi },
];

export default function Shell({ children, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = alertas.filter(a => !a.leida).length;

  const isActive = (path) =>
    path === '/dashboard'
      ? location.pathname === '/dashboard'
      : location.pathname.startsWith(path);

  return (
    <Theme theme="white">
      <HeaderContainer
        render={({ isSideNavExpanded, onClickSideNavExpand }) => (
          <>
            <Header aria-label="AmoxKin">
              <HeaderMenuButton
                aria-label={isSideNavExpanded ? 'Cerrar menú' : 'Abrir menú'}
                onClick={onClickSideNavExpand}
                isActive={isSideNavExpanded}
                isCollapsible
              />
              <HeaderName
                prefix=""
                onClick={() => navigate('/dashboard')}
                style={{ cursor: 'pointer', fontWeight: 400, display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <svg width="22" height="22" viewBox="0 0 60 60" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M 30 2 A 28 28 0 1 1 2 30" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="8" y1="49" x2="23" y2="13" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                  <line x1="23" y1="13" x2="38" y2="49" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                  <line x1="13" y1="37" x2="33" y2="37" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <rect x="16" y="40" width="3.5" height="7" rx="0.5" fill="#93c5fd"/>
                  <rect x="21" y="36" width="3.5" height="11" rx="0.5" fill="white" opacity="0.7"/>
                  <rect x="26" y="32" width="3.5" height="15" rx="0.5" fill="#93c5fd"/>
                  <line x1="40" y1="13" x2="40" y2="49" stroke="white" strokeWidth="3.5" strokeLinecap="round" opacity="0.8"/>
                  <line x1="40" y1="31" x2="53" y2="13" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
                  <line x1="40" y1="31" x2="55" y2="49" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
                  <path d="M 18 54 Q 36 62 54 42" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round"/>
                  <polyline points="54,42 50,45 56,47" stroke="#93c5fd" strokeWidth="1.8" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontFamily: 'Georgia, serif' }}>
                  Amox<strong>Kin</strong>
                </span>
              </HeaderName>

              <div style={{ flex: 1 }} />

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0 16px',
                fontSize: '12px',
                color: 'var(--cds-text-on-color)',
                opacity: 0.8,
              }}>
                <Renew size={14} style={{ color: '#42be65' }} />
                <span>Sincronizado hoy, 08:32</span>
              </div>
            </Header>

            <SideNav
              aria-label="Navegación principal"
              isRail
              expanded={isSideNavExpanded}
              isPersistent={false}
            >
              <SideNavItems>
                {/* Sección SAT */}
                {navSAT.map(({ path, label, Icon }) => (
                  <SideNavLink
                    key={path}
                    renderIcon={Icon}
                    isActive={isActive(path)}
                    onClick={() => {
                      navigate(path);
                      if (isSideNavExpanded) onClickSideNavExpand();
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      {label}
                      {path === '/alertas' && unreadCount > 0 && (
                        <span style={{
                          background: '#da1e28',
                          color: '#fff',
                          borderRadius: '10px',
                          padding: '0 6px',
                          fontSize: '10px',
                          fontWeight: 700,
                          lineHeight: '16px',
                          minWidth: '16px',
                          textAlign: 'center',
                        }}>
                          {unreadCount}
                        </span>
                      )}
                    </span>
                  </SideNavLink>
                ))}

                <SideNavDivider />

                {/* Sección AmoxKin */}
                {isSideNavExpanded && (
                  <div style={{ padding: '8px 16px 4px', fontSize: '10px', fontWeight: 700, color: '#6B7280', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                    Suite AmoxKin
                  </div>
                )}
                {navAmoxkin.map(({ path, label, Icon }) => (
                  <SideNavLink
                    key={path}
                    renderIcon={Icon}
                    isActive={isActive(path)}
                    onClick={() => {
                      navigate(path);
                      if (isSideNavExpanded) onClickSideNavExpand();
                    }}
                  >
                    {label}
                  </SideNavLink>
                ))}

                <SideNavDivider />

                <SideNavLink
                  renderIcon={Help}
                  isActive={isActive('/ayuda')}
                  onClick={() => navigate('/ayuda')}
                >
                  Ayuda
                </SideNavLink>

                <SideNavLink
                  renderIcon={Logout}
                  onClick={() => {
                    if (window.confirm('¿Deseas cerrar sesión?')) {
                      onLogout();
                    }
                  }}
                >
                  Cerrar sesión
                </SideNavLink>
              </SideNavItems>
            </SideNav>

            <div className="app-shell-content">
              {children}
            </div>
          </>
        )}
      />
    </Theme>
  );
}
