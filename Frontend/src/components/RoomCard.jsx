import React from 'react';

const RoomCard = ({ room, onDelete, showActions = false }) => {
  const imageUrl = room.images[0] 
    ? `http://localhost:8000/${room.images[0].image_path}` 
    : 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <div style={styles.card}>
      <img src={imageUrl} alt={room.title} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.title}>{room.title}</h3>
        <p style={styles.location}>📍 {room.location}</p>
        <div style={styles.details}>
          <span style={styles.price}>₹{room.rent_price}/month</span>
          <span style={styles.badge}>{room.property_type}</span>
        </div>
        <p style={styles.preference}>👤 {room.tenant_preference}</p>
        <p style={styles.contact}>📞 {room.contact_number}</p>
        {room.description && (
          <p style={styles.description}>{room.description}</p>
        )}
        {showActions && (
          <div style={styles.actions}>
            <button 
              onClick={() => onDelete(room.id)} 
              style={styles.deleteBtn}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'transform 0.3s',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  content: {
    padding: '1rem',
  },
  title: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.25rem',
    color: '#2c3e50',
  },
  location: {
    color: '#7f8c8d',
    margin: '0.25rem 0',
  },
  details: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '0.5rem 0',
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#27ae60',
  },
  badge: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.875rem',
  },
  preference: {
    color: '#7f8c8d',
    margin: '0.25rem 0',
  },
  contact: {
    color: '#2c3e50',
    fontWeight: '500',
    margin: '0.25rem 0',
  },
  description: {
    color: '#7f8c8d',
    fontSize: '0.875rem',
    margin: '0.5rem 0',
  },
  actions: {
    marginTop: '1rem',
    display: 'flex',
    gap: '0.5rem',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default RoomCard;