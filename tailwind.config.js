/** Design tokens = the Figma variables in the "Design Tokens" collection (Design System page). */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2B5BFF',        // color/primary
        'primary-dark': '#1E40D6', // color/primary-dark
        secondary: '#0B7A75',      // color/secondary
        background: '#F5F7FC',     // color/background
        surface: '#FFFFFF',        // color/surface
        ink: '#1B2438',            // color/text
        muted: '#667085',          // color/text-muted
        line: '#E1E6F0',           // color/border
        danger: '#C62828',         // color/error
        success: '#0F7B53',        // color/success
        disabled: '#E4E7EC',       // color/disabled
      },
      borderRadius: { r8: '8px', r12: '12px', r16: '16px' }, // radius/8, radius/12, radius/16
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
