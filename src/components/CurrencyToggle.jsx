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
    padding: '8px 12px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e5e7eb',
  },
  buttonGroup: {
    display: 'flex',
    gap: '8px',
    backgroundColor: '#f3f4f6',
    padding: '4px',
    borderRadius: '10px',
  },
  button: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: 'transparent',
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    minWidth: '90px',
    justifyContent: 'center',
  },
  activeButton: {
    backgroundColor: '#fff',
    color: '#2563eb',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  flagImage: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  flag: {
    fontSize: '16px',
  },
  currencyCode: {
    fontWeight: '700',
  },
  currencySymbol: {
    fontSize: '12px',
    opacity: 0.7,
  },
};

export default CurrencyToggle;
