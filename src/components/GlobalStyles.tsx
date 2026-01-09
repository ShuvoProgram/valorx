import React from 'react';

const GlobalStyles: React.FC = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Teko:wght@300;400;500;600;700&family=Rajdhani:wght@500;600;700&display=swap');
    
    :root {
      --brand-red: #ff4655;
      --brand-dark: #0f1923;
      --brand-light: #ece8e1;
      --brand-cyan: #00f0ff;
    }
    
    body {
      font-family: 'Rajdhani', sans-serif;
      background-color: var(--brand-dark);
      color: var(--brand-light);
      overflow-x: hidden;
      margin: 0;
    }
    
    .font-header { font-family: 'Teko', sans-serif; text-transform: uppercase; }
    
    ::selection { background: var(--brand-red); color: white; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #000; }
    ::-webkit-scrollbar-thumb { background: var(--brand-red); }

    .cut-corner { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%); }
    .cut-corner-top-right { clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%); }
    .cut-corner-bottom-left { clip-path: polygon(0 20px, 20px 0, 100% 0, 100% 100%, 0 100%); }
  `}</style>
);

export default GlobalStyles;
