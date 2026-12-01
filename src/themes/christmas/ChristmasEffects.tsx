import React from 'react';
import './christmasTheme.css';

export type ChristmasAccentSlot =
  | '99food'
  | 'instagram'
  | 'maps'
  | 'review'
  | 'location'
  | 'footer';

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  isCrystal: boolean;
}

// Quantidade enxuta (14 flocos) para leveza extrema em celulares Android/iPhone
const SNOWFLAKES: readonly SnowflakeSpec[] = [
  { id: 1, left: '6%', size: 4, duration: '15s', delay: '-2s', drift: '14px', opacity: 0.38, isCrystal: false },
  { id: 2, left: '14%', size: 9, duration: '19s', delay: '-8s', drift: '-12px', opacity: 0.34, isCrystal: true },
  { id: 3, left: '23%', size: 3.5, duration: '14s', delay: '-5s', drift: '10px', opacity: 0.32, isCrystal: false },
  { id: 4, left: '32%', size: 5, duration: '18s', delay: '-12s', drift: '-16px', opacity: 0.4, isCrystal: false },
  { id: 5, left: '41%', size: 8, duration: '21s', delay: '-3s', drift: '12px', opacity: 0.28, isCrystal: true },
  { id: 6, left: '50%', size: 3.5, duration: '16s', delay: '-9s', drift: '-10px', opacity: 0.3, isCrystal: false },
  { id: 7, left: '58%', size: 4.5, duration: '17s', delay: '-14s', drift: '15px', opacity: 0.36, isCrystal: false },
  { id: 8, left: '67%', size: 9, duration: '22s', delay: '-6s', drift: '-14px', opacity: 0.32, isCrystal: true },
  { id: 9, left: '75%', size: 4, duration: '15s', delay: '-11s', drift: '12px', opacity: 0.38, isCrystal: false },
  { id: 10, left: '83%', size: 5, duration: '20s', delay: '-4s', drift: '-12px', opacity: 0.34, isCrystal: false },
  { id: 11, left: '91%', size: 8.5, duration: '18s', delay: '-15s', drift: '10px', opacity: 0.32, isCrystal: true },
  { id: 12, left: '96%', size: 3.5, duration: '16s', delay: '-7s', drift: '-8px', opacity: 0.3, isCrystal: false },
  { id: 13, left: '18%', size: 4.5, duration: '23s', delay: '-17s', drift: '14px', opacity: 0.28, isCrystal: false },
  { id: 14, left: '79%', size: 4, duration: '19s', delay: '-13s', drift: '-11px', opacity: 0.3, isCrystal: false },
];

interface StarSpec {
  id: number;
  top: string;
  left?: string;
  right?: string;
  size: number;
  duration: string;
  delay: string;
}

const AMBIENT_STARS: readonly StarSpec[] = [
  { id: 1, top: '9%', left: '8%', size: 10, duration: '5.2s', delay: '0s' },
  { id: 2, top: '16%', right: '9%', size: 12, duration: '6.4s', delay: '-2.1s' },
  { id: 3, top: '28%', left: '5%', size: 8, duration: '5.8s', delay: '-1.3s' },
  { id: 4, top: '34%', right: '6%', size: 9, duration: '7s', delay: '-3.4s' },
  { id: 5, top: '56%', left: '4%', size: 9, duration: '6.2s', delay: '-0.8s' },
  { id: 6, top: '64%', right: '5%', size: 11, duration: '5.6s', delay: '-2.7s' },
  { id: 7, top: '82%', left: '7%', size: 8, duration: '6.8s', delay: '-1.9s' },
  { id: 8, top: '86%', right: '8%', size: 10, duration: '5.4s', delay: '-3.1s' },
];

const FAIRY_LIGHTS = [
  { x: 24, y: 4, color: '#fcd34d', delay: '0s', duration: '4.2s' },
  { x: 76, y: 9, color: '#dc2626', delay: '-1.1s', duration: '5s' },
  { x: 132, y: 11, color: '#fcd34d', delay: '-2.4s', duration: '4.6s' },
  { x: 188, y: 9, color: '#22c55e', delay: '-0.7s', duration: '5.4s' },
  { x: 240, y: 7, color: '#fef3c7', delay: '-3.1s', duration: '4.4s' },
  { x: 292, y: 9, color: '#dc2626', delay: '-1.8s', duration: '5.2s' },
  { x: 348, y: 11, color: '#fcd34d', delay: '-2.9s', duration: '4.8s' },
  { x: 404, y: 9, color: '#22c55e', delay: '-0.4s', duration: '5s' },
  { x: 456, y: 4, color: '#fcd34d', delay: '-2.2s', duration: '4.5s' },
] as const;

function FourPointStar({ size, className = '' }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1.5L14.3 9.7L22.5 12L14.3 14.3L12 22.5L9.7 14.3L1.5 12L9.7 9.7L12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TinySnowflakeIcon({ size, className = '' }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="4.2" y1="7.5" x2="19.8" y2="16.5" />
      <line x1="19.8" y1="7.5" x2="4.2" y2="16.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Camada de fundo natalina (flocos sutis, estrelas douradas e cordão de luz delicado no topo).
 * Totalmente `pointer-events-none`, sem impacto em cliques ou rolagem.
 */
export function ChristmasBackgroundEffects() {
  return (
    <div
      className="christmas-effects christmas-animations fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Toques sutis de atmosfera natalina preservando o fundo escuro + âmbar predominante */}
      <div className="absolute -top-16 -left-24 w-[280px] h-[280px] rounded-full bg-red-900/12 blur-[95px]" />
      <div className="absolute bottom-8 -right-24 w-[280px] h-[280px] rounded-full bg-emerald-950/20 blur-[95px]" />

      {/* Cordão delicado de micro-luzes douradas, vermelhas e verde-pinho na borda superior */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] opacity-85">
        <svg
          viewBox="0 0 480 18"
          fill="none"
          className="w-full h-[16px] sm:h-[18px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 2 Q120 14 240 7 Q360 14 480 2"
            stroke="rgba(251, 191, 36, 0.22)"
            strokeWidth="1"
          />
          {FAIRY_LIGHTS.map((bulb, idx) => (
            <g key={idx}>
              <circle
                cx={bulb.x}
                cy={bulb.y}
                r="4.2"
                fill={bulb.color}
                opacity="0.16"
                className="christmas-fairy-bulb"
                style={
                  {
                    '--bulb-delay': bulb.delay,
                    '--bulb-duration': bulb.duration,
                  } as React.CSSProperties
                }
              />
              <circle
                cx={bulb.x}
                cy={bulb.y}
                r="1.9"
                fill={bulb.color}
                className="christmas-fairy-bulb"
                style={
                  {
                    '--bulb-delay': bulb.delay,
                    '--bulb-duration': bulb.duration,
                  } as React.CSSProperties
                }
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Estrelas douradas discretas nas margens */}
      {AMBIENT_STARS.map((star) => (
        <div
          key={star.id}
          className="christmas-star text-amber-300/65"
          style={
            {
              top: star.top,
              left: star.left,
              right: star.right,
              '--star-duration': star.duration,
              '--star-delay': star.delay,
            } as React.CSSProperties
          }
        >
          <FourPointStar size={star.size} />
        </div>
      ))}

      {/* Flocos de neve lentos e leves */}
      {SNOWFLAKES.map((flake) =>
        flake.isCrystal ? (
          <span
            key={flake.id}
            className="christmas-snowflake christmas-snowflake-crystal"
            style={
              {
                left: flake.left,
                fontSize: `${flake.size}px`,
                '--snow-duration': flake.duration,
                '--snow-delay': flake.delay,
                '--snow-drift': flake.drift,
                '--snow-opacity': flake.opacity,
              } as React.CSSProperties
            }
          >
            ❄
          </span>
        ) : (
          <span
            key={flake.id}
            className="christmas-snowflake christmas-snowflake-dot"
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                '--snow-duration': flake.duration,
                '--snow-delay': flake.delay,
                '--snow-drift': flake.drift,
                '--snow-opacity': flake.opacity,
              } as React.CSSProperties
            }
          />
        )
      )}
    </div>
  );
}

/**
 * Decoração natalina delicada na logo: gorro de Papai Noel em camada transparente
 * independente sobre a cabeça do personagem, mantendo a imagem original 100% intacta.
 */
export function ChristmasLogoDecoration() {
  return (
    <div
      className="christmas-decoration pointer-events-none absolute -inset-1.5 z-20"
      aria-hidden="true"
    >
      {/* Aro luminoso dourado-natalino discreto */}
      <div className="christmas-logo-ring absolute inset-1 rounded-full" />

      {/* Camada transparente 1:1 com a imagem da logo para encaixe preciso do gorro na cabeça */}
      <div className="absolute inset-[12px] rounded-full overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          className="christmas-logo-hat-layer w-full h-full select-none"
          aria-hidden="true"
        >
          <defs>
            {/* Gradiente volumétrico do tecido vermelho (luz superior-esquerda acompanhando o personagem) */}
            <linearGradient id="galegoSantaRed" x1="22%" y1="10%" x2="86%" y2="85%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="46%" stopColor="#dc2626" />
              <stop offset="82%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>

            {/* Sombra suave na dobra da ponta caída */}
            <linearGradient id="galegoSantaFold" x1="15%" y1="15%" x2="88%" y2="85%">
              <stop offset="0%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>

            {/* Pelúcia branca macia com volume */}
            <linearGradient id="galegoSantaCuff" x1="35%" y1="0%" x2="55%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#f5f6f8" />
              <stop offset="100%" stopColor="#dde3ec" />
            </linearGradient>

            {/* Pompom branco fofo */}
            <radialGradient id="galegoSantaPompom" cx="38%" cy="32%" r="66%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#f3f4f6" />
              <stop offset="100%" stopColor="#d6dde7" />
            </radialGradient>

            {/* Sombra suave de contato sobre a testa */}
            <filter id="galegoHatContactShadow" x="-15%" y="-25%" width="130%" height="160%">
              <feGaussianBlur stdDeviation="0.95" />
            </filter>
          </defs>

          {/* 1. Contorno branco discreto estilo adesivo apenas na silhueta externa sobre o fundo amarelo */}
          <g
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity="0.88"
            fill="none"
          >
            {/* Silhueta externa do gorro vermelho */}
            <path d="M36.0 24.0 C41.2 14.5, 51.0 8.8, 61.5 9.6 C71.0 10.4, 79.2 15.8, 83.2 24.4 C84.2 26.6, 83.4 28.6, 81.4 29.0 C79.0 29.4, 77.6 26.8, 76.0 23.6 C74.4 20.6, 71.6 18.4, 68.5 18.4 C71.6 22.0, 74.0 27.0, 74.6 32.8" />
            {/* Silhueta externa do pompom */}
            <path d="M82.8 26.4 C84.6 26.1, 86.4 27.2, 86.7 29.0 C87.5 30.2, 87.2 32.2, 85.8 33.3 C84.8 34.5, 82.8 34.8, 81.4 34.0 C79.6 33.8, 78.4 32.4, 78.6 30.6 C78.2 29.0, 79.2 27.4, 80.7 27.0 C81.3 26.4, 82.1 26.2, 82.8 26.4 Z" />
          </g>

          {/* 2. Sombra quente sutil projetada pela pelúcia sobre a testa (encaixe natural na cabeça) */}
          <path
            d="M34.2 29.0 C44.5 26.6, 61.5 28.4, 75.2 37.8 C74.4 39.4, 72.4 39.8, 70.6 38.7 C58.6 31.3, 44.6 29.4, 35.2 31.0 Z"
            fill="#7c2d12"
            opacity="0.28"
            filter="url(#galegoHatContactShadow)"
          />

          {/* 3. Corpo vermelho principal do gorro inclinado acompanhando a cabeça */}
          <path
            d="M36.0 24.0 C41.2 14.5, 51.0 8.8, 61.5 9.6 C71.0 10.4, 79.2 15.8, 83.2 24.4 C84.2 26.6, 83.4 28.6, 81.4 29.0 C79.0 29.4, 77.6 26.8, 76.0 23.6 C74.4 20.6, 71.6 18.4, 68.5 18.4 C71.6 22.0, 74.0 27.0, 74.6 32.8 L36.0 24.0 Z"
            fill="url(#galegoSantaRed)"
            stroke="#261712"
            strokeWidth="0.95"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Sombra da dobra lateral onde a ponta do gorro cai */}
          <path
            d="M65.8 17.8 C69.8 18.0, 73.6 20.2, 76.6 24.8 C78.0 27.0, 79.5 28.4, 81.6 28.2 C79.8 24.4, 77.5 20.8, 73.8 18.4 C71.0 16.6, 68.0 16.8, 65.8 17.8 Z"
            fill="url(#galegoSantaFold)"
            opacity="0.62"
          />

          {/* Vinco delicado da dobra do tecido */}
          <path
            d="M64.6 17.4 C67.6 17.6, 70.2 18.8, 72.2 21.0"
            stroke="#7f1d1d"
            strokeWidth="0.85"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Reflexo suave de luz no lado superior esquerdo do gorro */}
          <path
            d="M42.2 18.8 C45.8 13.8, 52.0 11.4, 58.6 11.8 C53.8 12.6, 48.2 15.0, 44.8 19.6 Z"
            fill="#ff9e96"
            opacity="0.34"
          />

          {/* 4. Pompom branco fofo na ponta */}
          <path
            d="M82.8 26.4 C84.6 26.1, 86.4 27.2, 86.7 29.0 C87.5 30.2, 87.2 32.2, 85.8 33.3 C84.8 34.5, 82.8 34.8, 81.4 34.0 C79.6 33.8, 78.4 32.4, 78.6 30.6 C78.2 29.0, 79.2 27.4, 80.7 27.0 C81.3 26.4, 82.1 26.2, 82.8 26.4 Z"
            fill="url(#galegoSantaPompom)"
            stroke="#261712"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <ellipse
            cx="81.9"
            cy="28.9"
            rx="1.5"
            ry="0.95"
            transform="rotate(-22 81.9 28.9)"
            fill="#ffffff"
            opacity="0.92"
          />

          {/* 5. Borda branca fofa abraçando a curva da cabeça sem cobrir sobrancelhas ou óculos */}
          <path
            d="M33.2 28.8 C31.4 27.2, 32.0 23.6, 35.2 22.6 C38.0 21.4, 42.2 21.0, 45.8 21.5 C49.4 20.8, 54.4 21.2, 58.2 22.4 C62.2 22.8, 66.4 24.2, 69.6 26.4 C73.0 27.6, 76.2 30.2, 77.5 33.2 C78.8 35.8, 77.2 39.0, 74.2 38.6 C71.4 38.2, 68.6 36.2, 65.8 34.8 C61.8 32.8, 57.2 31.2, 52.6 30.4 C47.8 29.4, 43.0 29.2, 38.8 29.8 C36.2 30.2, 34.5 30.0, 33.2 28.8 Z"
            fill="url(#galegoSantaCuff)"
            stroke="#261712"
            strokeWidth="0.95"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Textura suave de pelúcia na faixa branca */}
          <path
            d="M37.8 24.8 C40.8 24.1, 44.0 24.1, 46.8 24.6 M54.6 25.0 C58.2 25.6, 61.6 26.8, 64.8 28.4 M70.2 31.2 C72.0 32.3, 73.4 33.5, 74.4 34.8"
            stroke="#cbd5e1"
            strokeWidth="0.75"
            strokeLinecap="round"
            opacity="0.72"
          />
        </svg>
      </div>

      {/* Pequeno presente de Natal vermelho e dourado na borda inferior esquerda do círculo */}
      <div className="christmas-gift-badge absolute left-[15.5%] bottom-[22%] -translate-x-1/2 translate-y-1/2 -rotate-[10deg] pointer-events-none select-none">
        {/* Brilho dourado muito suave combinando com a iluminação da logo */}
        <div className="christmas-gift-glow absolute -inset-1.5 rounded-full bg-amber-400/25 blur-[6px]" />
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="relative w-7 h-7 sm:w-[30px] sm:h-[30px] drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)]"
          aria-hidden="true"
        >
          <defs>
            {/* Corpo vermelho natalino da caixa */}
            <linearGradient id="galegoGiftBoxRed" x1="15%" y1="0%" x2="88%" y2="100%">
              <stop offset="0%" stopColor="#e11d2e" />
              <stop offset="55%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>

            {/* Tampa vermelha levemente mais iluminada */}
            <linearGradient id="galegoGiftLidRed" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="60%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>

            {/* Fita e laço dourados */}
            <linearGradient id="galegoGiftGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="45%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>

          {/* Laço dourado superior (alça esquerda e direita) */}
          <path
            d="M17.8 11.4 C15.2 6.8, 9.6 6.4, 9.8 9.6 C10.0 11.8, 13.8 12.2, 17.4 12.0 Z"
            fill="url(#galegoGiftGold)"
            stroke="#2a1610"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          <path
            d="M18.2 11.4 C20.8 6.8, 26.4 6.4, 26.2 9.6 C26.0 11.8, 22.2 12.2, 18.6 12.0 Z"
            fill="url(#galegoGiftGold)"
            stroke="#2a1610"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          {/* Nó central do laço */}
          <rect
            x="15.8"
            y="9.8"
            width="4.4"
            height="3.2"
            rx="1.4"
            fill="url(#galegoGiftGold)"
            stroke="#2a1610"
            strokeWidth="0.8"
          />

          {/* Base / corpo da caixa */}
          <rect
            x="7.2"
            y="16.4"
            width="21.6"
            height="14.4"
            rx="2.4"
            fill="url(#galegoGiftBoxRed)"
            stroke="#2a1610"
            strokeWidth="0.9"
          />

          {/* Sombra discreta projetada pela tampa sobre o corpo */}
          <rect x="7.7" y="16.8" width="20.6" height="2.2" fill="#450a0a" opacity="0.38" />

          {/* Fita dourada vertical no corpo */}
          <rect
            x="15.7"
            y="16.4"
            width="4.6"
            height="14.4"
            fill="url(#galegoGiftGold)"
            stroke="#2a1610"
            strokeWidth="0.7"
          />

          {/* Tampa da caixa */}
          <rect
            x="5.8"
            y="11.6"
            width="24.4"
            height="5.6"
            rx="1.8"
            fill="url(#galegoGiftLidRed)"
            stroke="#2a1610"
            strokeWidth="0.9"
          />

          {/* Fita dourada vertical na tampa */}
          <rect
            x="15.5"
            y="11.6"
            width="5.0"
            height="5.6"
            fill="url(#galegoGiftGold)"
            stroke="#2a1610"
            strokeWidth="0.7"
          />

          {/* Reflexo sutil de luz na tampa e na caixa */}
          <path
            d="M8.0 13.0 H13.6"
            stroke="#fecaca"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.45"
          />
          <circle cx="17.3" cy="11.0" r="0.65" fill="#fffbeb" opacity="0.9" />
        </svg>
      </div>

      {/* Estrelinhas douradas sutis ladeando o logotipo */}
      <div
        className="christmas-star text-amber-300 absolute -top-0.5 -left-1.5"
        style={{ '--star-duration': '4.8s', '--star-delay': '-0.5s' } as React.CSSProperties}
      >
        <FourPointStar size={11} />
      </div>
      <div
        className="christmas-star text-amber-200/80 absolute bottom-2 -right-2"
        style={{ '--star-duration': '5.8s', '--star-delay': '-2.2s' } as React.CSSProperties}
      >
        <FourPointStar size={8} />
      </div>
    </div>
  );
}

/**
 * Pequenos detalhes natalinos para cards, botões e rodapé.
 * Todos posicionados de forma absoluta ou sem interferir no layout original.
 */
export function ChristmasCardAccent({ slot }: { slot: ChristmasAccentSlot }) {
  switch (slot) {
    case '99food':
      return (
        <div
          className="christmas-decoration pointer-events-none absolute inset-0 overflow-hidden rounded-[14px]"
          aria-hidden="true"
        >
          {/* Filete festivo dourado-carmim ultra-discreto no topo interno */}
          <div className="absolute top-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-transparent via-amber-200/70 to-transparent" />
          {/* Brilho estrelado suave no canto superior direito */}
          <div
            className="christmas-star text-amber-100/90 absolute top-2 right-12"
            style={{ '--star-duration': '4.4s', '--star-delay': '-0.8s' } as React.CSSProperties}
          >
            <FourPointStar size={10} />
          </div>
          <div
            className="christmas-star text-amber-200/75 absolute bottom-2 right-16"
            style={{ '--star-duration': '5.6s', '--star-delay': '-2.3s' } as React.CSSProperties}
          >
            <FourPointStar size={7} />
          </div>
        </div>
      );

    case 'instagram':
      return (
        <div
          className="christmas-decoration pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          aria-hidden="true"
        >
          <div className="absolute top-0 right-4 w-20 h-[1px] bg-gradient-to-r from-transparent via-amber-300/45 to-transparent" />
          <div
            className="christmas-star text-amber-300/70 absolute top-2 right-3"
            style={{ '--star-duration': '5.5s', '--star-delay': '-1.4s' } as React.CSSProperties}
          >
            <FourPointStar size={8} />
          </div>
        </div>
      );

    case 'maps':
      return (
        <div
          className="christmas-decoration pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-4 w-24 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/45 to-transparent" />
          <div className="absolute top-2 right-3 text-amber-200/40">
            <TinySnowflakeIcon size={10} />
          </div>
        </div>
      );

    case 'review':
      return (
        <div
          className="christmas-decoration pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-5 right-5 h-[1px] bg-gradient-to-r from-transparent via-amber-400/45 to-transparent" />
          <div
            className="christmas-star text-amber-300/80 absolute top-2 right-3"
            style={{ '--star-duration': '4.8s', '--star-delay': '-1.9s' } as React.CSSProperties}
          >
            <FourPointStar size={9} />
          </div>
        </div>
      );

    case 'location':
      return (
        <div
          className="christmas-decoration pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          aria-hidden="true"
        >
          {/* Realce festivo elegante sobre a linha superior do card de localização */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-red-600/85 via-50% to-emerald-700/85 opacity-85" />
          <div className="absolute top-3 left-3 text-amber-300/45">
            <TinySnowflakeIcon size={11} />
          </div>
          <div
            className="christmas-star text-amber-300/65 absolute top-3 right-3.5"
            style={{ '--star-duration': '5.8s', '--star-delay': '-0.9s' } as React.CSSProperties}
          >
            <FourPointStar size={10} />
          </div>
        </div>
      );

    case 'footer':
      return (
        <div
          className="christmas-decoration pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 bg-[#090a0d]"
          aria-hidden="true"
        >
          <span className="w-1 h-1 rounded-full bg-red-600/80" />
          <FourPointStar size={9} className="text-amber-400/85" />
          <span className="w-1 h-1 rounded-full bg-emerald-600/80" />
        </div>
      );

    default:
      return null;
  }
}
