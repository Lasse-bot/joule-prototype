/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // SAP uses '72' font family - we load it via Google Fonts fallback
        sans: ['"72"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        joule: {
          // Core brand
          primary:    '#5D36FF',   // Joule Accent 5 / send button / input border
          accent2:    '#A100C2',   // sapAssistant_Color2 / badge
          'accent2-dark': '#8700B8',
          // Gradient stops
          'grad-top': '#5D36FF',
          'grad-bot': '#A100C2',
          // App shell
          bg:         '#F7F7F7',  // Containters/App Background
          white:      '#FFFFFF',
          // Sidebar / nav
          'sidebar-bg': '#F7F7F7',
          border:      '#D9D9D9',
          // Text scale (SAP)
          'text-primary':   '#1D2D3E',  // most body text
          'text-secondary': '#32363A',  // secondary/disclaimer
          'text-dark':      '#131E29',  // input text / darkest
          'text-mid':       '#223548',  // cursor / mid tone
          // Message bubbles
          'bubble-bg':  '#EFF1F2',  // Joule message bubble bg
          // Input field
          'input-border': '#5D36FF',
          'input-shadow': 'rgba(93, 54, 255, 0.16)',
          // States / interactive
          blue:         '#0064D9',  // link / lite button hover
          'blue-primary': '#0070F2', // primary button
        }
      },
      backgroundImage: {
        // Panel header gradient (exact from Figma)
        'joule-header': 'linear-gradient(180deg, #5D36FF 0%, #6431FA 100%)',
        // Welcome screen gradient (exact from Figma)
        'joule-welcome': 'linear-gradient(180deg, #5D36FF 6.46%, #A100C2 93.76%)',
        // Alt intro gradient
        'joule-intro': 'linear-gradient(180deg, #6135FE 0%, #A100C2 100%)',
      },
      boxShadow: {
        // Joule window shadow (XL)
        'joule-window': '0px 0px 2px rgba(91, 115, 139, 0.16), 0px 32px 64px rgba(91, 115, 139, 0.16)',
        // Input field shadow
        'joule-input':  '0px 0px 2px rgba(93, 54, 255, 0.16), 0px 4px 8px rgba(93, 54, 255, 0.16)',
        // Quick reply pill shadow
        'joule-pill':   '0px 0px 2px rgba(27, 144, 255, 0.16), 0px 4px 8px rgba(27, 144, 255, 0.16)',
        // Scroll-to-bottom button
        'scroll-btn':   '0px 2px 8px rgba(0, 0, 0, 0.10), 0px 0px 1px rgba(0, 0, 0, 0.10)',
      },
      borderRadius: {
        'joule-window': '16px',
        'joule-bubble': '8px',      // bubble: 8 8 8 0
        'joule-input':  '20px',     // input area
        'joule-btn':    '24px',     // icon buttons in input
        'joule-header-btn': '8px',  // header icon buttons
      },
      fontSize: {
        // SAP type scale
        'sap-xs':  ['11px', { lineHeight: '12px' }],  // disclaimer
        'sap-sm':  ['12px', { lineHeight: '16px' }],  // sidebar labels
        'sap-md':  ['14px', { lineHeight: '20px' }],  // body / input
        'sap-lg':  ['16px', { lineHeight: '18px' }],  // header title / H5
        'sap-xl':  ['20px', { lineHeight: '30px' }],  // "Hello Lasse"
        'sap-2xl': ['42px', { lineHeight: '60px', letterSpacing: '-1px' }], // How can I help
      },
      height: {
        'topbar': '56px',
        'input-area': '44px',
      },
    },
  },
  plugins: [],
}
