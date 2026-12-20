import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const iconMap = {
  sparkles: '<path d="m12 3-1.2 4.8L6 9l4.8 1.2L12 15l1.2-4.8L18 9l-4.8-1.2L12 3Z"/><path d="m19 15-.55 2.45L16 18l2.45.55L19 21l.55-2.45L22 18l-2.45-.55L19 15Z"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  search: '<circle cx="11" cy="11" r="6.7"/><path d="m16 16 4.4 4.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  message: '<path d="M20 11.6a7 7 0 0 1-7.3 7.1 8 8 0 0 1-3.1-.6L5 20l1.3-3.6a7 7 0 1 1 13.7-4.8Z"/>',
  code: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5l-3 14"/>',
  folder: '<path d="M3.5 6.5h6l2 2h9v9.8a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7V6.5Z"/><path d="M3.5 10h17"/>',
  users: '<circle cx="9" cy="9" r="3"/><path d="M3.8 19a5.2 5.2 0 0 1 10.4 0M16 7.5a3 3 0 0 1 0 5.8M17 15a4.1 4.1 0 0 1 3.2 4"/>',
  book: '<path d="M4 5.7A2.7 2.7 0 0 1 6.7 3H20v15.5H6.7A2.7 2.7 0 0 0 4 21V5.7Z"/><path d="M4 5.7v15.1M8 7h8M8 11h8"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.4 2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  upload: '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M5 14.5v3.2A1.3 1.3 0 0 0 6.3 19h11.4a1.3 1.3 0 0 0 1.3-1.3v-3.2"/>',
  check: '<path d="m5 12 4.2 4.2L19.5 6"/>',
  shield: '<path d="M12 3.5 19 6v5.2c0 4.3-2.9 7.3-7 9.3-4.1-2-7-5-7-9.3V6l7-2.5Z"/><path d="m8.8 12 2.1 2.1 4.5-4.5"/>',
  external: '<path d="M14 5h5v5M19 5l-8 8"/><path d="M18 13.5v4A1.5 1.5 0 0 1 16.5 19h-10A1.5 1.5 0 0 1 5 17.5v-10A1.5 1.5 0 0 1 6.5 6h4"/>',
  heart: '<path d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.8 2.3Z"/>',
  download: '<path d="M12 4v10M7.5 10.5 12 15l4.5-4.5M5 19h14"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  send: '<path d="m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z"/><path d="M10.3 13.7 21 3"/>',
  eye: '<path d="M2.8 12s3.2-6 9.2-6 9.2 6 9.2 6-3.2 6-9.2 6-9.2-6-9.2-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  zap: '<path d="m13 2-9 11h7l-1 9 9-12h-7l1-8Z"/>',
  layers: '<path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z"/><path d="m3 12 9 4.8 9-4.8M3 16.2l9 4.8 9-4.8"/>',
  terminal: '<path d="m5 7 5 5-5 5M12.5 17H19"/>',
  globe: '<circle cx="12" cy="12" r="8.7"/><path d="M3.5 12h17M12 3.3c2.1 2.4 3.1 5.3 3.1 8.7s-1 6.3-3.1 8.7c-2.1-2.4-3.1-5.3-3.1-8.7S9.9 5.7 12 3.3Z"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
  bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18C21 16 18 16 18 9ZM10 21h4"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/>',
  logOut: '<path d="M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H10M15 8l4 4-4 4M19 12H9"/>',
  moon: '<path d="M20.3 15.8A8.6 8.6 0 0 1 8.2 3.7 8.8 8.8 0 1 0 20.3 15.8Z"/>',
  sun: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v2M12 19.5v2M4.1 4.1l1.4 1.4M18.5 18.5l1.4 1.4M2.5 12h2M19.5 12h2M4.1 19.9l1.4-1.4M18.5 5.5l1.4-1.4"/>',
  google: '<path d="M21 12.2c0-.7-.1-1.4-.2-2H12v3.8h5a4.2 4.2 0 0 1-1.9 2.7v2.3h3.1c1.8-1.7 2.8-4 2.8-6.8Z" fill="currentColor" stroke="none"/><path d="M12 21c2.6 0 4.8-.9 6.4-2.4l-3.1-2.3c-.9.6-2 .9-3.3.9-2.5 0-4.6-1.7-5.4-4H3.4v2.4A9.7 9.7 0 0 0 12 21Z" fill="currentColor" opacity=".72" stroke="none"/><path d="M6.6 13.2a5.8 5.8 0 0 1 0-2.4V8.4H3.4a9.1 9.1 0 0 0 0 7.2l3.2-2.4Z" fill="currentColor" opacity=".54" stroke="none"/><path d="M12 6.8c1.4 0 2.7.5 3.7 1.5l2.8-2.8C16.8 3.8 14.6 3 12 3a9.7 9.7 0 0 0-8.6 5.4l3.2 2.4c.8-2.3 2.9-4 5.4-4Z" fill="currentColor" opacity=".9" stroke="none"/>',
  discord: '<path d="M8.3 8.1a13.2 13.2 0 0 0-3.2 1.6c-1.8 2.7-2.2 5.4-2 8 2.2 1.7 4.3 2.2 6.4 2.2l1-1.3c-1.2-.4-2.1-.9-3-1.5l.7-.5c1.8.9 3.7 1.3 5.8 1.3 2 0 4-.4 5.8-1.3l.7.5c-.9.6-1.9 1.1-3 1.5l1 1.3c2.1 0 4.2-.5 6.4-2.2.2-2.6-.2-5.3-2-8a13.2 13.2 0 0 0-3.2-1.6l-.8 1.3c-2-.3-4-.3-5.8 0l-.8-1.3ZM9.4 14.6c-.7 0-1.3-.7-1.3-1.6s.6-1.6 1.3-1.6 1.3.7 1.3 1.6-.6 1.6-1.3 1.6Zm5.2 0c-.7 0-1.3-.7-1.3-1.6s.6-1.6 1.3-1.6 1.3.7 1.3 1.6-.6 1.6-1.3 1.6Z" fill="currentColor" stroke="none"/>',
  github: '<path d="M12 3.5a8.7 8.7 0 0 0-2.8 17c.4.1.6-.2.6-.4v-1.6c-2.5.5-3-.9-3-.9-.4-1-.9-1.2-.9-1.2-.8-.6.1-.6.1-.6.9.1 1.3.9 1.3.9.8 1.3 2.1.9 2.6.7.1-.6.3-.9.6-1.1-2-.2-4.1-1-4.1-4.5 0-1 .4-1.8.9-2.5-.1-.2-.4-1.2.1-2.4 0 0 .8-.3 2.5.9a8.5 8.5 0 0 1 4.6 0c1.7-1.2 2.5-.9 2.5-.9.5 1.2.2 2.2.1 2.4.6.7.9 1.5.9 2.5 0 3.5-2.1 4.3-4.1 4.5.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A8.7 8.7 0 0 0 12 3.5Z" fill="currentColor" stroke="none"/>',
  play: '<path d="m9 6 9 6-9 6V6Z"/>',
  file: '<path d="M7 3.5h6l4 4v13H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M13 3.5v4h4M8.5 12h7M8.5 15.5h5"/>',
  paperclip: '<path d="m8 12.5 5.8-5.8a3 3 0 0 1 4.2 4.2l-7.5 7.5a4.6 4.6 0 0 1-6.5-6.5l7-7a2.8 2.8 0 1 1 4 4l-6.5 6.5a1 1 0 0 1-1.4-1.4l5.5-5.5"/>',
  rocket: '<path d="M14.7 4.1c2-1.8 4-1.8 4-1.8s0 2-1.8 4L12 11.2l-2.1-2.1 4.8-5Z"/><path d="m12 11.2-3.1.2-2.2 2.2 3.1.6.6 3.1 2.2-2.2.2-3.1M8.7 16.3l-2.8 2.8M6.2 17.5l-1.7-.3-.3-1.7 1.8-1.8"/><circle cx="16.1" cy="6.3" r="1.2"/>',
  layout: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 9v11"/>',
};

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: iconMap[name] || iconMap.sparkles }}
    />
  );
}

const threadSeed = [
  {
    id: 'thread-1',
    title: '¿Cómo estructuro un bot de Discord con comandos slash?',
    excerpt: 'Estoy migrando mi bot a discord.js v14 y quiero separar los comandos, eventos y servicios sin crear un monstruo imposible de mantener.',
    category: 'Discord bots',
    categoryClass: 'violet',
    author: 'NikoDev',
    initials: 'ND',
    avatarClass: 'avatar-violet',
    replies: 18,
    views: '1.2k',
    time: 'hace 8 min',
    solved: true,
    tags: ['javascript', 'discord.js'],
  },
  {
    id: 'thread-2',
    title: 'Sistema de inventario optimizado para MTA:SA',
    excerpt: 'Comparto la base que estoy usando para sincronizar inventarios con SQLite y evitar llamadas repetidas al servidor.',
    category: 'MTA:SA',
    categoryClass: 'orange',
    author: 'Renz0',
    initials: 'RZ',
    avatarClass: 'avatar-orange',
    replies: 9,
    views: '864',
    time: 'hace 26 min',
    solved: false,
    tags: ['lua', 'sqlite'],
  },
  {
    id: 'thread-3',
    title: '¿Vale la pena usar Rojo en un proyecto de Roblox?',
    excerpt: 'Me gustaría conocer experiencias reales con Rojo + Git para trabajar en equipo y automatizar los deploys de Studio.',
    category: 'Roblox',
    categoryClass: 'pink',
    author: 'MauStudio',
    initials: 'MS',
    avatarClass: 'avatar-pink',
    replies: 27,
    views: '2.8k',
    time: 'hace 1 h',
    solved: true,
    tags: ['roblox', 'rojo'],
  },
  {
    id: 'thread-4',
    title: 'Busco colaboradores para un launcher open source',
    excerpt: 'Un launcher multiplataforma para servidores de la comunidad. Stack: Tauri, Rust y React. ¿Quién se suma?',
    category: 'Proyectos',
    categoryClass: 'cyan',
    author: 'VikaCode',
    initials: 'VC',
    avatarClass: 'avatar-cyan',
    replies: 12,
    views: '642',
    time: 'hace 2 h',
    solved: false,
    tags: ['rust', 'react'],
  },
  {
    id: 'thread-5',
    title: 'Mi primer servidor SA-MP en Linux: notas y errores',
    excerpt: 'Dejo una guía corta para quienes recién empiezan a desplegar un servidor y se encuentran con permisos o plugins que no cargan.',
    category: 'SA-MP',
    categoryClass: 'lime',
    author: 'FedeOps',
    initials: 'FO',
    avatarClass: 'avatar-lime',
    replies: 6,
    views: '508',
    time: 'hace 3 h',
    solved: false,
    tags: ['linux', 'samp'],
  },
];

const resourceSeed = [
  { id: 'resource-1', type: 'Plantilla', name: 'Aether Discord Starter', meta: 'Node.js · discord.js 14', size: '2.4 MB', downloads: '1.8k', color: 'violet', icon: 'discord', author: 'Aether Team', updated: 'actualizado ayer' },
  { id: 'resource-2', type: 'Sistema', name: 'Inventory Core', meta: 'Lua · MTA:SA · SQLite', size: '840 KB', downloads: '924', color: 'orange', icon: 'layers', author: 'Renz0', updated: 'actualizado hace 3 d' },
  { id: 'resource-3', type: 'Kit', name: 'Rojo Base Project', meta: 'Luau · Roblox Studio', size: '6.8 MB', downloads: '2.1k', color: 'pink', icon: 'rocket', author: 'MauStudio', updated: 'actualizado hace 5 d' },
  { id: 'resource-4', type: 'Starter', name: 'SAMP Linux Deploy', meta: 'Pawn · Docker · Linux', size: '18.2 MB', downloads: '476', color: 'lime', icon: 'terminal', author: 'FedeOps', updated: 'actualizado hace 1 sem' },
];

const docs = [
  { id: 'docs-1', icon: 'rocket', kicker: 'Primeros pasos', title: 'Tu primera contribución', text: 'Conoce el flujo de trabajo de Aether, abre tu perfil y comparte tu primer proyecto en minutos.', color: 'cyan', read: '5 min de lectura' },
  { id: 'docs-2', icon: 'code', kicker: 'Fundamentos', title: 'Buenas prácticas para código compartido', text: 'Convenciones, README, licencias y una checklist para publicar recursos que otros puedan usar.', color: 'violet', read: '8 min de lectura' },
  { id: 'docs-3', icon: 'shield', kicker: 'Comunidad', title: 'Reglas y convivencia', text: 'Un espacio técnico, directo y amable. Todo lo que necesitas saber antes de abrir un hilo.', color: 'lime', read: '3 min de lectura' },
];

const onlinePeople = [
  { name: 'LauMakers', role: 'Frontend', color: 'avatar-cyan' },
  { name: 'SamuDev', role: 'Discord bots', color: 'avatar-violet' },
  { name: 'Ari_Roblox', role: 'Roblox', color: 'avatar-pink' },
  { name: 'ByteFede', role: 'Backend', color: 'avatar-orange' },
];

function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The interface remains usable even if localStorage is blocked.
  }
}

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return 'sin archivo';
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** i).toFixed(i > 1 ? 1 : 0)} ${units[i]}`;
}

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <span className="logo-orbit logo-orbit-one" />
      <span className="logo-orbit logo-orbit-two" />
      <span className="logo-core" />
    </span>
  );
}

function Avatar({ initials, className = 'avatar-cyan', small = false }) {
  return <span className={`avatar ${className} ${small ? 'avatar-small' : ''}`}>{initials}</span>;
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Header({ activeSection, setActiveSection, query, setQuery, user, onAuth, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <div className="announcement-bar">
        <div className="shell announcement-inner">
          <span className="announcement-dot" />
          <span><strong>Aether v1.0</strong> ya está online — descubre el nuevo laboratorio de proyectos.</span>
          <button type="button" onClick={() => navigate('recursos')}>Ver novedades <Icon name="arrowUpRight" size={14} /></button>
        </div>
      </div>
      <header className="site-header">
        <div className="shell header-inner">
          <button className="brand" type="button" onClick={() => navigate('inicio')} aria-label="Ir al inicio">
            <LogoMark />
            <span className="brand-copy"><strong>AETHER</strong><small>GAME LAB</small></span>
          </button>
          <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
            <button type="button" className={activeSection === 'inicio' ? 'active' : ''} onClick={() => navigate('inicio')}>Inicio</button>
            <button type="button" className={activeSection === 'documentacion' ? 'active' : ''} onClick={() => navigate('documentacion')}>Documentación</button>
            <button type="button" className={activeSection === 'foro' ? 'active' : ''} onClick={() => navigate('foro')}>Foro <span className="nav-count">12</span></button>
            <button type="button" className={activeSection === 'showcase' ? 'active' : ''} onClick={() => navigate('showcase')}>Showcase</button>
          </nav>
          <div className="header-actions">
            <label className="header-search" aria-label="Buscar en Aether">
              <Icon name="search" size={16} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && navigate('foro')} placeholder="Buscar en Aether" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="locale-button" type="button" aria-label="Cambiar idioma">ES <Icon name="chevronDown" size={14} /></button>
            {user ? (
              <div className="profile-wrap">
                <button className="profile-button" type="button" onClick={() => setProfileOpen((value) => !value)} aria-label="Abrir perfil">
                  <Avatar initials={user.initials} className="avatar-cyan" small />
                  <Icon name="chevronDown" size={14} />
                </button>
                {profileOpen && (
                  <div className="profile-menu">
                    <div className="profile-menu-head"><Avatar initials={user.initials} className="avatar-cyan" small /><div><strong>{user.name}</strong><small>Miembro de Aether</small></div></div>
                    <button type="button" onClick={() => { setProfileOpen(false); scrollToSection('recursos'); }}><Icon name="user" size={15} /> Mi espacio</button>
                    <button type="button" onClick={() => { setProfileOpen(false); onLogout(); }}><Icon name="logOut" size={15} /> Cerrar sesión</button>
                  </div>
                )}
              </div>
            ) : (
              <button className="button button-dark button-small" type="button" onClick={onAuth}>Entrar <Icon name="arrowUpRight" size={15} /></button>
            )}
            <button className="mobile-menu-button" type="button" onClick={() => setMobileOpen((value) => !value)} aria-label="Abrir menú"><Icon name={mobileOpen ? 'x' : 'menu'} size={21} /></button>
          </div>
        </div>
      </header>
    </>
  );
}

function Hero({ onAuth, setQuery }) {
  return (
    <section className="hero shell section-anchor" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> EL LABORATORIO DE LA COMUNIDAD <span className="eyebrow-index">01 / 04</span></div>
        <h1>Construimos el<br /><em>próximo universo.</em></h1>
        <p className="hero-lead">Aether Game Lab es el punto de encuentro para quienes convierten ideas en código. Aprende, comparte y crea junto a una comunidad que habla tu mismo idioma.</p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={() => scrollToSection('foro')}>Explorar la comunidad <Icon name="arrowUpRight" size={17} /></button>
          <button className="button button-ghost" type="button" onClick={onAuth}>Crear mi cuenta <span className="button-shortcut">↗</span></button>
        </div>
        <div className="hero-proof"><div className="proof-avatars"><Avatar initials="ND" className="avatar-violet" small /><Avatar initials="MS" className="avatar-pink" small /><Avatar initials="FO" className="avatar-orange" small /><Avatar initials="+" className="avatar-dark" small /></div><span><strong>+8.4k</strong> creadores ya están dentro</span></div>
      </div>
      <div className="hero-visual" aria-label="Visualización del ecosistema Aether">
        <div className="visual-grid" />
        <div className="orbit orbit-large" /><div className="orbit orbit-medium" /><div className="orbit orbit-small" />
        <div className="planet-glow" /><div className="planet-core"><LogoMark /><span>AETHER<br /><small>CORE</small></span></div>
        <div className="float-card float-card-top"><span className="live-pulse" /> <span>COMMUNITY STATUS</span><strong>All systems <b>online</b></strong></div>
        <div className="float-card float-card-code"><div className="code-card-top"><span><i className="code-dot dot-red" /><i className="code-dot dot-yellow" /><i className="code-dot dot-green" /></span><small>server.js</small><Icon name="more" size={15} /></div><pre><code><span className="code-purple">const</span> <span className="code-blue">aether</span> = <span className="code-green">await</span> lab.<span className="code-yellow">connect</span>();{`\n`}<span className="code-purple">return</span> aether.<span className="code-yellow">create</span>({'{'}{`\n`}  <span className="code-blue">ideas</span>: <span className="code-green">'∞'</span>,{`\n`}  <span className="code-blue">limits</span>: <span className="code-green">false</span>{`\n`}{'}'});</code></pre></div>
        <div className="float-card float-card-bottom"><div className="mini-icon mini-icon-lime"><Icon name="zap" size={16} /></div><div><small>BUILD VELOCITY</small><strong>+28.4%</strong></div><span className="mini-chart"><i /><i /><i /><i /><i /><i /><i /></span></div>
        <span className="visual-label label-a">01</span><span className="visual-label label-b">∞</span><span className="visual-label label-c">π</span>
      </div>
    </section>
  );
}

function StatsBar() {
  return <section className="stats-bar shell" aria-label="Estadísticas de Aether"><div className="stat"><strong>8.4k</strong><span>creadores activos</span></div><div className="stat"><strong>2.6k</strong><span>proyectos compartidos</span></div><div className="stat"><strong>14.8k</strong><span>respuestas útiles</span></div><div className="stat"><strong>24/7</strong><span>laboratorio abierto</span></div><div className="stat-status"><span className="status-dot" /> <span>Comunidad en movimiento</span></div></section>;
}

function FeatureSection() {
  return (
    <section className="section shell feature-section section-anchor" id="documentacion">
      <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> POR QUÉ AETHER <span className="eyebrow-index">02 / 04</span></div><h2>Menos ruido.<br /><em>Más creación.</em></h2></div><p>Todo lo que necesitas para pasar de una idea rápida a algo que la comunidad pueda probar, mejorar y llevar más lejos.</p></div>
      <div className="feature-grid">
        <article className="feature-card feature-card-main"><div className="feature-top"><div className="feature-icon icon-cyan"><Icon name="book" size={22} /></div><span className="card-index">01</span></div><div><h3>Aprende a tu ritmo</h3><p>Guías prácticas, documentación con contexto y respuestas de gente que ya pasó por ahí.</p></div><button className="round-arrow" type="button" onClick={() => scrollToSection('docs-list')}><Icon name="arrowUpRight" size={18} /></button><div className="feature-lines" /></article>
        <article className="feature-card feature-card-dark"><div className="feature-top"><div className="feature-icon icon-violet"><Icon name="users" size={22} /></div><span className="card-index">02</span></div><div><h3>Encuentra tu squad</h3><p>Conecta con creadores, comparte contexto y construye en equipo.</p></div><div className="mini-member-stack"><Avatar initials="LA" className="avatar-cyan" small /><Avatar initials="SA" className="avatar-violet" small /><Avatar initials="AR" className="avatar-pink" small /><span>+8.4k</span></div></article>
        <article className="feature-card feature-card-wide"><div className="wide-copy"><div className="feature-top"><div className="feature-icon icon-lime"><Icon name="folder" size={22} /></div><span className="card-index">03</span></div><h3>Tu código merece un lugar</h3><p>Publica repos, kits y proyectos completos. Versiona, recibe feedback y deja tu aporte para la siguiente generación.</p><button className="text-link" type="button" onClick={() => scrollToSection('recursos')}>Explorar recursos <Icon name="arrowUpRight" size={15} /></button></div><div className="folder-visual"><div className="folder-tab" /><div className="folder-body"><Icon name="code" size={42} /><span>.zip</span><span>.lua</span><span>.json</span></div></div></article>
        <article className="feature-card feature-card-accent"><div className="feature-top"><div className="feature-icon icon-orange"><Icon name="shield" size={22} /></div><span className="card-index">04</span></div><h3>Hecho para durar</h3><p>Contenido versionado, perfiles con reputación y un espacio con reglas claras.</p><div className="security-badge"><Icon name="check" size={13} /> Comunidad verificada</div></article>
      </div>
    </section>
  );
}

function ThreadRow({ thread, onOpen }) {
  return (
    <button className="thread-row" type="button" onClick={() => onOpen(thread)}>
      <Avatar initials={thread.initials} className={thread.avatarClass} />
      <div className="thread-content"><div className="thread-title-line"><h3>{thread.title}</h3>{thread.solved && <span className="solved-badge"><Icon name="check" size={11} /> Resuelto</span>}</div><p>{thread.excerpt}</p><div className="thread-meta"><span className={`category-pill ${thread.categoryClass}`}>{thread.category}</span>{thread.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}<span className="thread-author">por <strong>{thread.author}</strong></span></div></div>
      <div className="thread-stats"><span><Icon name="message" size={15} /> {thread.replies}</span><span><Icon name="eye" size={15} /> {thread.views}</span><small>{thread.time}</small></div><Icon name="chevronRight" size={18} className="thread-chevron" />
    </button>
  );
}

function ForumSection({ threads, onOpenThread, onNewThread, query, onClearSearch }) {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const categories = ['Todos', 'Discord bots', 'SA-MP', 'MTA:SA', 'Roblox', 'Lenguajes'];
  const visibleThreads = threads.filter((thread) => activeFilter === 'Todos' || thread.category === activeFilter);
  return (
    <section className="section shell forum-section section-anchor" id="foro">
      <div className="section-heading forum-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> EL FORO <span className="eyebrow-index">03 / 04</span></div><h2>La pregunta correcta<br /><em>abre una puerta.</em></h2></div><p>Un foro para preguntar sin miedo, compartir lo que aprendiste y encontrar a alguien que sepa exactamente por dónde empezar.</p></div>
      <div className="forum-layout">
        <div className="forum-main">
          <div className="forum-toolbar"><div className="filter-list">{categories.map((category) => <button type="button" key={category} className={activeFilter === category ? 'active' : ''} onClick={() => setActiveFilter(category)}>{category}{category === 'Todos' && <span>12</span>}</button>)}</div><button className="filter-button" type="button"><Icon name="filter" size={16} /> Filtrar <Icon name="chevronDown" size={13} /></button></div>
          {query && <div className="search-notice"><Icon name="search" size={15} /> Mostrando resultados para <strong>“{query}”</strong><button type="button" onClick={onClearSearch}>Limpiar</button></div>}
          <div className="thread-list">{visibleThreads.length ? visibleThreads.map((thread) => <ThreadRow thread={thread} key={thread.id} onOpen={onOpenThread} />) : <div className="empty-state"><Icon name="search" size={24} /><strong>No encontramos hilos en esta categoría</strong><span>Prueba con otro filtro o abre una nueva conversación.</span></div>}</div>
          <div className="forum-footer"><span>Mostrando {visibleThreads.length} de {threads.length} conversaciones</span><button className="text-link" type="button" onClick={() => setActiveFilter('Todos')}>Ver todas <Icon name="arrowUpRight" size={15} /></button></div>
        </div>
        <aside className="forum-aside"><div className="aside-card ask-card"><div className="aside-card-label"><span className="live-pulse" /> ABIERTA AHORA</div><h3>¿Tienes algo<br />en mente?</h3><p>Tu siguiente pregunta puede ayudar a cientos de creadores.</p><button className="button button-primary button-full" type="button" onClick={onNewThread}><Icon name="plus" size={17} /> Abrir un hilo</button><div className="ask-card-orbit" /></div><div className="aside-card online-card"><div className="aside-title"><span>Creadores conectados</span><strong>2,184</strong></div><div className="online-people">{onlinePeople.map((person) => <div className="online-person" key={person.name}><span className="online-avatar-wrap"><Avatar initials={person.name.slice(0, 2).toUpperCase()} className={person.color} small /><i /></span><div><strong>{person.name}</strong><small>{person.role}</small></div><span className="online-status" /></div>)}</div><button className="text-link muted-link" type="button" onClick={() => scrollToSection('showcase')}>Ver actividad reciente <Icon name="arrowUpRight" size={14} /></button></div></aside>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section className="section shell showcase-section section-anchor" id="showcase">
      <div className="showcase-header"><div><div className="eyebrow"><span className="eyebrow-line" /> SHOWCASE <span className="eyebrow-index">04 / 04</span></div><h2>Lo que pasa cuando<br /><em>compartimos.</em></h2></div><button className="button button-ghost" type="button" onClick={() => scrollToSection('recursos')}>Ver todos los proyectos <Icon name="arrowUpRight" size={16} /></button></div>
      <div className="showcase-grid"><article className="showcase-card showcase-card-large"><div className="showcase-art art-nebula"><div className="art-grid" /><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-center"><Icon name="rocket" size={27} /></div><span className="art-corner">01 / 03</span></div><div className="showcase-copy"><div><span className="project-type">PROYECTO DESTACADO</span><h3>Aether City RP</h3><p>Un mapa abierto y modular para servidores de rol con una comunidad construyendo cada distrito.</p></div><div className="project-foot"><div className="project-authors"><Avatar initials="AC" className="avatar-cyan" small /><span>por <strong>Aether Collective</strong></span></div><span className="project-stat"><Icon name="heart" size={15} /> 248</span></div></div></article><article className="showcase-card showcase-card-small"><div className="showcase-art art-terminal"><span className="terminal-label">~/aether-lab</span><div className="terminal-lines"><span><b>›</b> npm run create</span><span className="terminal-success">✓ compiling ideas...</span><span><b>›</b> ready in 1.42s</span></div></div><div className="showcase-copy"><span className="project-type">TOOLKIT</span><h3>Creator CLI</h3><div className="project-foot"><span className="project-lang"><Icon name="terminal" size={14} /> Node.js</span><span className="project-stat"><Icon name="download" size={15} /> 1.1k</span></div></div></article><article className="showcase-card showcase-card-small"><div className="showcase-art art-pixels"><div className="pixel-star">✦</div><div className="pixel-sun" /><div className="pixel-mountain mountain-one" /><div className="pixel-mountain mountain-two" /><span className="art-corner">PIXEL / 24</span></div><div className="showcase-copy"><span className="project-type">RECURSO VISUAL</span><h3>Neon Valley Pack</h3><div className="project-foot"><span className="project-lang"><Icon name="folder" size={14} /> 42 assets</span><span className="project-stat"><Icon name="heart" size={15} /> 89</span></div></div></article></div>
    </section>
  );
}

function ResourceCard({ resource }) {
  return <article className="resource-card"><div className={`resource-icon resource-icon-${resource.color}`}><Icon name={resource.icon} size={21} /></div><div className="resource-info"><div className="resource-type">{resource.type}</div><h3>{resource.name}</h3><p>{resource.meta}</p><div className="resource-bottom"><span><Icon name="download" size={13} /> {resource.downloads}</span><span>{resource.size}</span></div></div><button className="resource-more" type="button" aria-label={`Más opciones para ${resource.name}`}><Icon name="more" size={17} /></button></article>;
}

function ResourcesSection({ resources, onUpload }) {
  return <section className="section shell resources-section section-anchor" id="recursos"><div className="resources-top"><div><div className="eyebrow"><span className="eyebrow-line" /> RECURSOS ABIERTOS</div><h2>Lo que compartes,<br /><em>se multiplica.</em></h2><p>Proyectos reales, listos para explorar. Descarga, adapta y devuelve una mejora.</p></div><button className="button button-primary" type="button" onClick={onUpload}><Icon name="upload" size={16} /> Publicar proyecto</button></div><div className="resources-grid">{resources.map((resource) => <ResourceCard resource={resource} key={resource.id} />)}</div><div className="resources-note"><Icon name="shield" size={15} /><span>Todos los recursos incluyen licencia, autoría y control de versiones.</span><button className="text-link" type="button" onClick={() => scrollToSection('docs-list')}>Cómo publicamos <Icon name="arrowUpRight" size={14} /></button></div></section>;
}

function DocsSection({ onAuth }) {
  return <section className="section shell docs-section" id="docs-list"><div className="docs-header"><div><div className="eyebrow"><span className="eyebrow-line" /> BASE DE CONOCIMIENTO</div><h2>El mapa para<br /><em>llegar más lejos.</em></h2></div><p>No importa dónde estés empezando. Hay una ruta para ti.</p></div><div className="docs-grid">{docs.map((doc) => <button className="doc-card" type="button" key={doc.id} onClick={() => onAuth()}><div className={`doc-icon doc-icon-${doc.color}`}><Icon name={doc.icon} size={21} /></div><span className="doc-kicker">{doc.kicker}</span><h3>{doc.title}</h3><p>{doc.text}</p><div className="doc-footer"><span><Icon name="clock" size={14} /> {doc.read}</span><Icon name="arrowUpRight" size={17} /></div></button>)}</div></section>;
}

function Footer({ onAuth }) {
  return <footer className="site-footer"><div className="shell footer-main"><div className="footer-brand"><button className="brand" type="button" onClick={() => scrollToSection('inicio')}><LogoMark /><span className="brand-copy"><strong>AETHER</strong><small>GAME LAB</small></span></button><p>Un espacio abierto para quienes crean mundos con código.</p><div className="footer-social"><button type="button" aria-label="GitHub"><Icon name="github" size={17} /></button><button type="button" aria-label="Discord" onClick={onAuth}><Icon name="discord" size={17} /></button><button type="button" aria-label="X"><span>𝕏</span></button></div></div><div className="footer-links"><div><span>Explora</span><button type="button" onClick={() => scrollToSection('documentacion')}>Documentación</button><button type="button" onClick={() => scrollToSection('foro')}>Foro</button><button type="button" onClick={() => scrollToSection('showcase')}>Showcase</button></div><div><span>Comunidad</span><button type="button" onClick={onAuth}>Crear una cuenta</button><button type="button" onClick={() => scrollToSection('recursos')}>Publicar proyecto</button><button type="button" onClick={onAuth}>Código de conducta</button></div><div><span>Stack</span><button type="button">SA-MP & MTA</button><button type="button">Discord bots</button><button type="button">Roblox & más</button></div></div></div><div className="shell footer-bottom"><span>© 2024–2025 Aether Game Lab. Hecho con curiosidad.</span><span>Diseñado para <strong>crear sin límites</strong> <Icon name="sparkles" size={13} /></span></div></footer>;
}

function ModalShell({ title, eyebrow, children, onClose, wide = false }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open'); };
  }, [onClose]);
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true"><button className="modal-close" type="button" onClick={onClose} aria-label="Cerrar"><Icon name="x" size={19} /></button>{eyebrow && <div className="modal-eyebrow">{eyebrow}</div>}<h2>{title}</h2>{children}</div></div>;
}

function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const submit = (event) => {
    event.preventDefault();
    const fallbackName = form.name || form.email.split('@')[0] || 'Nuevo creador';
    onSuccess({ name: fallbackName, initials: fallbackName.slice(0, 2).toUpperCase(), provider: 'Aether' });
  };
  const socialLogin = (provider) => onSuccess({ name: provider === 'Google' ? 'Google Explorer' : 'Discord Builder', initials: provider === 'Google' ? 'GE' : 'DB', provider });
  return <ModalShell title={mode === 'login' ? 'Bienvenido de vuelta.' : 'Entra al laboratorio.'} eyebrow="AETHER ID" onClose={onClose}><p className="modal-intro">Tu espacio para guardar proyectos, seguir conversaciones y construir con otros.</p><div className="social-buttons"><button className="social-button google" type="button" onClick={() => socialLogin('Google')}><Icon name="google" size={18} /> Continuar con Google</button><button className="social-button discord" type="button" onClick={() => socialLogin('Discord')}><Icon name="discord" size={18} /> Continuar con Discord</button></div><div className="or-divider"><span>o usa tu email</span></div><form className="auth-form" onSubmit={submit}>{mode === 'register' && <label>¿Cómo te llamas?<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Tu nombre o alias" /></label>}<label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="tu@email.com" /></label><label>Contraseña<input required minLength="6" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Mínimo 6 caracteres" /></label><button className="button button-primary button-full" type="submit">{mode === 'login' ? 'Entrar al laboratorio' : 'Crear mi cuenta'} <Icon name="arrowUpRight" size={16} /></button></form><p className="modal-switch">{mode === 'login' ? '¿Aún no tienes cuenta?' : '¿Ya eres parte de Aether?'} <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Regístrate gratis' : 'Inicia sesión'}</button></p><div className="auth-note"><Icon name="shield" size={14} /> Demo de interfaz lista para conectar OAuth con Google y Discord.</div></ModalShell>;
}

function NewThreadModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ title: '', category: 'Discord bots', details: '', tags: '' });
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event) => {
    event.preventDefault();
    const name = 'Tú';
    onCreate({ id: `thread-${Date.now()}`, title: form.title, excerpt: form.details || 'Nueva conversación de la comunidad.', category: form.category, categoryClass: form.category === 'Discord bots' ? 'violet' : form.category === 'Roblox' ? 'pink' : 'cyan', author: name, initials: 'TU', avatarClass: 'avatar-cyan', replies: 0, views: '0', time: 'ahora', solved: false, tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean).slice(0, 3) });
  };
  return <ModalShell title="Abre una conversación." eyebrow="NUEVO HILO" onClose={onClose} wide><p className="modal-intro">Da un poco de contexto. Una buena pregunta hace que la respuesta llegue más rápido.</p><form className="thread-form" onSubmit={submit}><label>Título del hilo<input required value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="Ej. ¿Cómo optimizo este loop en Lua?" /></label><div className="form-row"><label>Categoría<select value={form.category} onChange={(event) => update('category', event.target.value)}><option>Discord bots</option><option>SA-MP</option><option>MTA:SA</option><option>Roblox</option><option>Lenguajes</option><option>Proyectos</option></select></label><label>Tags <span className="label-hint">separados por coma</span><input value={form.tags} onChange={(event) => update('tags', event.target.value)} placeholder="lua, optimización" /></label></div><label>¿Qué estás construyendo?<textarea required rows="5" value={form.details} onChange={(event) => update('details', event.target.value)} placeholder="Comparte el contexto, lo que probaste y dónde te trabaste..." /></label><div className="form-footer"><span><Icon name="paperclip" size={15} /> Puedes añadir código después de publicar</span><button className="button button-primary" type="submit">Publicar hilo <Icon name="send" size={15} /></button></div></form></ModalShell>;
}

function UploadModal({ onClose, onPublish }) {
  const [form, setForm] = useState({ name: '', description: '', type: 'Proyecto' });
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);
  const maxBytes = 20 * 1024 * 1024 * 1024;
  const chooseFile = (candidate) => {
    if (!candidate) return;
    if (candidate.size > maxBytes) { window.alert('El archivo supera el límite de 20 GB.'); return; }
    setFile(candidate);
    if (!form.name) setForm((current) => ({ ...current, name: candidate.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') }));
  };
  const submit = (event) => {
    event.preventDefault();
    onPublish({ id: `resource-${Date.now()}`, type: form.type, name: form.name, meta: 'Proyecto de la comunidad', size: formatBytes(file?.size), downloads: '0', color: 'cyan', icon: 'folder', author: 'Tú', updated: 'publicado ahora', description: form.description });
  };
  return <ModalShell title="Publica algo que hiciste." eyebrow="NUEVO RECURSO" onClose={onClose} wide><p className="modal-intro">Comparte un proyecto, una plantilla o ese código que puede ahorrarle horas a alguien.</p><form className="upload-form" onSubmit={submit}><div className={`drop-zone ${dragging ? 'is-dragging' : ''} ${file ? 'has-file' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); chooseFile(event.dataTransfer.files?.[0]); }} onClick={() => inputRef.current?.click()}><input ref={inputRef} type="file" hidden onChange={(event) => chooseFile(event.target.files?.[0])} /><div className="drop-icon"><Icon name={file ? 'check' : 'upload'} size={24} /></div>{file ? <><strong>{file.name}</strong><span>{formatBytes(file.size)} · listo para publicar</span></> : <><strong>Arrastra tu archivo aquí</strong><span>o haz clic para buscar en tu dispositivo</span></>}<small>Límite por archivo: <strong>20 GB</strong> · ZIP, RAR, 7Z, código y más</small></div><div className="form-row"><label>Nombre del proyecto<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Mi proyecto open source" /></label><label>Tipo<select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}><option>Proyecto</option><option>Plantilla</option><option>Snippet</option><option>Pack de assets</option></select></label></div><label>Descripción breve<textarea required rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="¿Qué hace y para quién es útil?" /></label><div className="form-footer"><span><Icon name="shield" size={15} /> Se publicará con licencia y autoría</span><button className="button button-primary" type="submit">Publicar recurso <Icon name="upload" size={15} /></button></div></form></ModalShell>;
}

function ThreadModal({ thread, onClose, onReply }) {
  const [reply, setReply] = useState('');
  const sendReply = (event) => {
    event.preventDefault();
    if (!reply.trim()) return;
    onReply(thread.id, reply.trim());
    setReply('');
  };
  return <ModalShell title={thread.title} eyebrow={thread.category.toUpperCase()} onClose={onClose} wide><div className="thread-detail-head"><Avatar initials={thread.initials} className={thread.avatarClass} /><div><strong>{thread.author}</strong><span>publicó {thread.time} · {thread.views} vistas</span></div>{thread.solved && <span className="solved-badge"><Icon name="check" size={11} /> Resuelto</span>}</div><p className="thread-detail-excerpt">{thread.excerpt}</p><div className="thread-detail-tags">{thread.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><div className="reply-divider"><span>{thread.replies} respuestas</span><span>Ordenar por más recientes</span></div><div className="sample-reply"><Avatar initials="AG" className="avatar-lime" small /><div><div className="reply-meta"><strong>Aether Guide</strong><span>hace 5 min</span><span className="helper-badge">Guía</span></div><p>Prueba separar la inicialización de los handlers y registrar cada comando desde una carpeta independiente. Así podrás testear cada parte sin tocar el resto.</p><button type="button" className="reply-action"><Icon name="heart" size={14} /> 12</button></div></div><form className="reply-form" onSubmit={sendReply}><Avatar initials="TU" className="avatar-cyan" small /><input value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Escribe una respuesta útil..." /><button type="submit" aria-label="Enviar respuesta"><Icon name="send" size={16} /></button></form></ModalShell>;
}

function Toast({ message, onClose }) {
  useEffect(() => { const timer = setTimeout(onClose, 3500); return () => clearTimeout(timer); }, [onClose]);
  return <div className="toast"><span className="toast-check"><Icon name="check" size={15} /></span><span>{message}</span><button type="button" onClick={onClose}><Icon name="x" size={15} /></button></div>;
}

function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [query, setQuery] = useState('');
  const [threads, setThreads] = useState(() => readStorage('aether-threads', threadSeed));
  const [resources, setResources] = useState(() => readStorage('aether-resources', resourceSeed));
  const [user, setUser] = useState(() => readStorage('aether-user', null));
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => saveStorage('aether-threads', threads), [threads]);
  useEffect(() => saveStorage('aether-resources', resources), [resources]);
  useEffect(() => saveStorage('aether-user', user), [user]);

  const filteredThreads = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return threads;
    return threads.filter((thread) => [thread.title, thread.excerpt, thread.category, thread.author, ...thread.tags].join(' ').toLowerCase().includes(normalized));
  }, [threads, query]);

  const showToast = (message) => setToast(message);
  const handleAuthSuccess = (nextUser) => { setUser(nextUser); setModal(null); showToast(`Bienvenido, ${nextUser.name}. Tu espacio está listo.`); };
  const handleLogout = () => { setUser(null); showToast('Sesión cerrada. Vuelve cuando quieras.'); };
  const createThread = (thread) => { setThreads((current) => [thread, ...current]); setModal(null); showToast('Hilo publicado. La comunidad ya puede responder.'); setTimeout(() => scrollToSection('foro'), 80); };
  const publishResource = (resource) => { setResources((current) => [resource, ...current]); setModal(null); showToast('Recurso guardado en tu biblioteca local.'); setTimeout(() => scrollToSection('recursos'), 80); };
  const replyToThread = (id) => { setThreads((current) => current.map((thread) => thread.id === id ? { ...thread, replies: thread.replies + 1 } : thread)); setModal((current) => current?.type === 'thread' ? { ...current, thread: { ...current.thread, replies: current.thread.replies + 1 } } : current); showToast('Respuesta añadida al hilo.'); };

  return <div className="app"><Header activeSection={activeSection} setActiveSection={setActiveSection} query={query} setQuery={setQuery} user={user} onAuth={() => setModal('auth')} onLogout={handleLogout} /><main><Hero onAuth={() => setModal('auth')} setQuery={setQuery} /><StatsBar /><FeatureSection /><ForumSection threads={filteredThreads} onOpenThread={(thread) => setModal({ type: 'thread', thread })} onNewThread={() => setModal('new-thread')} query={query} onClearSearch={() => setQuery('')} /><ShowcaseSection /><ResourcesSection resources={resources} onUpload={() => setModal('upload')} /><DocsSection onAuth={() => setModal('auth')} /></main><Footer onAuth={() => setModal('auth')} />{modal === 'auth' && <AuthModal onClose={() => setModal(null)} onSuccess={handleAuthSuccess} />}{modal === 'new-thread' && <NewThreadModal onClose={() => setModal(null)} onCreate={createThread} />}{modal === 'upload' && <UploadModal onClose={() => setModal(null)} onPublish={publishResource} />}{modal?.type === 'thread' && <ThreadModal thread={modal.thread} onClose={() => setModal(null)} onReply={replyToThread} />}{toast && <Toast message={toast} onClose={() => setToast('')} />}</div>;
}

createRoot(document.getElementById('root')).render(<App />);
