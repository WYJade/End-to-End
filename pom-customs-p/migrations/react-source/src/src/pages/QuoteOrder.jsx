import React from 'react';

const QuoteOrder = ({ onNavigate }) => {
  const handleInternationalClick = () => {
    onNavigate('InternationalQuote');
  };

  const handleDomesticClick = () => {
    onNavigate('DomesticQuote');
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      <h2 style={{ 
        color: '#fff', 
        margin: 0,
        fontSize: '20px',
        fontWeight: 500,
        marginBottom: '24px'
      }}>
        Quote Order
      </h2>

      <div style={{ 
        display: 'flex', 
        gap: '24px', 
        justifyContent: 'center',
        alignItems: 'center',
        height: 'calc(100vh - 150px)'
      }}>
        <div 
          onClick={handleInternationalClick}
          style={{
            width: '300px',
            height: '300px',
            backgroundColor: '#1e1e2d',
            border: '1px solid #303030',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            position: 'relative',
            '&:hover': {
              transform: 'scale(1.02)'
            }
          }}
        >
          <h3 style={{ 
            color: '#fff',
            marginBottom: '16px',
            fontSize: '24px'
          }}>
            International
          </h3>
          <p style={{ 
            color: '#a2a3b7',
            textAlign: 'center',
            margin: '0 0 40px',
            padding: '0 24px'
          }}>
            Create international shipping quote
          </p>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleInternationalClick();
            }}
            style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              position: 'absolute',
              bottom: '24px'
            }}
          >
            Go to inquiry
          </button>
        </div>

        <div 
          onClick={handleDomesticClick}
          style={{
            width: '300px',
            height: '300px',
            backgroundColor: '#1e1e2d',
            border: '1px solid #303030',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            position: 'relative',
            '&:hover': {
              transform: 'scale(1.02)'
            }
          }}
        >
          <h3 style={{ 
            color: '#fff',
            marginBottom: '16px',
            fontSize: '24px'
          }}>
            Domestic
          </h3>
          <p style={{ 
            color: '#a2a3b7',
            textAlign: 'center',
            margin: '0 0 40px',
            padding: '0 24px'
          }}>
            Create domestic shipping quote
          </p>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleDomesticClick();
            }}
            style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              position: 'absolute',
              bottom: '24px'
            }}
          >
            Go to inquiry
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuoteOrder; 