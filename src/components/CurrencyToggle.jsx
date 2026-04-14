import React from 'react';

const CurrencyToggle = ({ currency, onCurrencyChange }) => {
  const currencies = [
    { code: 'USD', symbol: '$', flag: '/Flags/usa.webp' },
    { code: 'INR', symbol: '₹', flag: '/Flags/india.webp' },
    { code: 'NGN', symbol: '₦', flag: '/Flags/ngn.webp' }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.buttonGroup}>
        {currencies.map((curr) => (
          <button
            key={curr.code}
            onClick={() => onCurrencyChange(curr.code)}
            style={{
              ...styles.button,
              ...(currency === curr.code ? styles.activeButton : {}),
            }}
          >
            <img src={curr.flag} alt={curr.code} style={styles.flagImage} />
            <span style={styles.currencyCode}>{curr.code}</span>
            <span style={styles.currencySymbol}>{curr.symbol}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    padding: '6px 8px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e5e7eb',
  },
  buttonGroup: {
    display: 'flex',
    gap: '4px',
    backgroundColor: '#f3f4f6',
    padding: '3px',
    borderRadius: '8px',
    flexWrap: 'wrap',
  },
  button: {
    padding: '8px 10px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    color: '#6b7280',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    minWidth: '70px',
    justifyContent: 'center',
  },
  activeButton: {
    backgroundColor: '#fff',
    color: '#2563eb',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  flagImage: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    objectFit: 'cover',
    flexShrink: 0,
  },
  flag: {
    fontSize: '14px',
  },
  currencyCode: {
    fontWeight: '700',
  },
  currencySymbol: {
    fontSize: '11px',
    opacity: 0.7,
  },
};

export default CurrencyToggle;
