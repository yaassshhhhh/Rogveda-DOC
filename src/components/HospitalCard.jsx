import React, { useState } from 'react';

const HospitalCard = ({ hospital, currency, conversionRate }) => {
  const getLowestPriceCombination = () => {
    let lowestPrice = Infinity;
    let lowestDoctor = hospital.doctors[0].id;
    let lowestRoom = hospital.roomTypes[0];

    hospital.doctors.forEach(doctor => {
      hospital.roomTypes.forEach(room => {
        const price = hospital.pricing[doctor.id][room];
        if (price < lowestPrice) {
          lowestPrice = price;
          lowestDoctor = doctor.id;
          lowestRoom = room;
        }
      });
    });

    return { doctor: lowestDoctor, room: lowestRoom };
  };

  const lowest = getLowestPriceCombination();
  const [selectedDoctor, setSelectedDoctor] = useState(lowest.doctor);
  const [selectedRoom, setSelectedRoom] = useState(lowest.room);
  const [isHovered, setIsHovered] = useState(false);

  const currentPrice = hospital.pricing[selectedDoctor][selectedRoom];
  const convertedPrice = Math.round(currentPrice * conversionRate);

  const formatPrice = (price) => {
    return price.toLocaleString();
  };

  const getCurrencySymbol = () => {
    switch(currency) {
      case 'USD': return '$';
      case 'INR': return '₹';
      case 'NGN': return '₦';
      default: return '$';
    }
  };

  return (
    <div 
      style={{
        ...styles.card,
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: isHovered 
          ? '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)'
          : '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.imageContainer}>
        <img 
          src={hospital.image} 
          alt={hospital.name}
          style={styles.image}
        />
        <div style={styles.badge}>
          <span style={styles.badgeIcon}>✓</span> Verified
        </div>
        <div style={styles.ratingBadge}>
          <span style={styles.star}>⭐</span> 4.8
        </div>
      </div>
      
      <div style={styles.content}>
        <div style={styles.header}>
          <div>
            <h3 style={styles.hospitalName}>{hospital.name}</h3>
            <p style={styles.location}>📍 {hospital.location}</p>
          </div>
        </div>

        <div style={styles.procedureTag}>
          <span style={styles.procedureIcon}>🏥</span>
          {hospital.procedure}
        </div>

        <div style={styles.divider}></div>

        <div style={styles.selectorsContainer}>
          <div style={styles.selectorGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>👨‍⚕️</span>
              Select Doctor
            </label>
            <select 
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              style={styles.select}
            >
              {hospital.doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.selectorGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🛏️</span>
              Room Type
            </label>
            <select 
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              style={styles.select}
            >
              {hospital.roomTypes.map(room => (
                <option key={room} value={room}>
                  {room}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={styles.priceContainer}>
          <div style={styles.priceHeader}>
            <span style={styles.priceLabel}>Total Package Price</span>
            <span style={styles.priceNote}>All-inclusive</span>
          </div>
          <div style={styles.priceDisplay}>
            <span style={styles.price}>
              {getCurrencySymbol()}{formatPrice(convertedPrice)}
            </span>
            <span style={styles.priceSubtext}>per procedure</span>
          </div>
          <div style={styles.priceFeatures}>
            <span style={styles.priceFeature}>✓ Surgery</span>
            <span style={styles.priceFeature}>✓ Hospital Stay</span>
            <span style={styles.priceFeature}>✓ Medications</span>
          </div>
        </div>

        <button 
          style={{
            ...styles.bookButton,
            backgroundColor: isHovered ? '#1d4ed8' : '#2563eb',
          }}
        >
          <span style={styles.buttonIcon}>📅</span>
          Book Consultation
        </button>

        <div style={styles.footer}>
          <span style={styles.footerItem}>
            <span style={styles.footerIcon}>🕐</span>
            Response in 24hrs
          </span>
          <span style={styles.footerItem}>
            <span style={styles.footerIcon}>💬</span>
            Free Consultation
          </span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    border: '1px solid #e5e7eb',
    cursor: 'pointer',
    maxWidth: '100%',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: '200px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  badge: {
    position: 'absolute',
    top: '16px',
    left: '16px',
    backgroundColor: 'rgba(16, 185, 129, 0.95)',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backdropFilter: 'blur(10px)',
  },
  badgeIcon: {
    fontSize: '10px',
  },
  ratingBadge: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    color: '#111827',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backdropFilter: 'blur(10px)',
  },
  star: {
    fontSize: '12px',
  },
  content: {
    padding: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  hospitalName: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '6px',
    lineHeight: '1.3',
    wordBreak: 'break-word',
  },
  location: {
    fontSize: '12px',
    color: '#6b7280',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    flexWrap: 'wrap',
  },
  procedureTag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    padding: '8px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '16px',
  },
  procedureIcon: {
    fontSize: '14px',
  },
  divider: {
    height: '1px',
    backgroundColor: '#e5e7eb',
    marginBottom: '20px',
  },
  selectorsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '20px',
  },
  selectorGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  labelIcon: {
    fontSize: '14px',
  },
  select: {
    padding: '12px 14px',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    fontSize: '14px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    outline: 'none',
    transition: 'all 0.2s',
    fontWeight: '500',
    color: '#111827',
  },
  priceContainer: {
    background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '16px',
    border: '2px solid #bfdbfe',
  },
  priceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  priceLabel: {
    fontSize: '12px',
    color: '#1e40af',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  priceNote: {
    fontSize: '11px',
    color: '#3b82f6',
    backgroundColor: '#fff',
    padding: '3px 8px',
    borderRadius: '4px',
    fontWeight: '600',
  },
  priceDisplay: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    marginBottom: '12px',
    flexWrap: 'wrap',
  },
  price: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#1e40af',
    lineHeight: '1',
    wordBreak: 'break-all',
  },
  priceSubtext: {
    fontSize: '11px',
    color: '#6b7280',
  },
  priceFeatures: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  priceFeature: {
    fontSize: '11px',
    color: '#1e40af',
    fontWeight: '500',
  },
  bookButton: {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)',
    whiteSpace: 'nowrap',
  },
  buttonIcon: {
    fontSize: '18px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '14px',
    paddingTop: '14px',
    borderTop: '1px solid #e5e7eb',
    gap: '8px',
    flexWrap: 'wrap',
  },
  footerItem: {
    fontSize: '11px',
    color: '#6b7280',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontWeight: '500',
    whiteSpace: 'nowrap',
  },
  footerIcon: {
    fontSize: '13px',
  },
};

export default HospitalCard;
