import React from 'react';

const Loader = ({ fullPage = false }) => {
  const loaderContent = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="spinner" style={{ 
        width: '40px', 
        height: '40px', 
        border: '4px solid var(--border-color)', 
        borderTopColor: 'var(--primary-color)', 
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <p className="mt-4" style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Loading<span>...</span></p>
    </div>
  );

  if (fullPage) {
    return (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};

export default Loader;
