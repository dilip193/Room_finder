import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard';
import { roomAPI } from '../services/api';

const MyRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyRooms = async () => {
    setLoading(true);
    try {
      const response = await roomAPI.getMyRooms();
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await roomAPI.deleteRoom(id);
        alert('Room deleted successfully!');
        fetchMyRooms();
      } catch (error) {
        alert('Failed to delete room');
      }
    }
  };

  useEffect(() => {
    fetchMyRooms();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Room Listings</h1>
      {loading ? (
        <p style={styles.loading}>Loading your rooms...</p>
      ) : rooms.length === 0 ? (
        <p style={styles.noRooms}>
          You haven't added any rooms yet. Click "Add Room" to get started!
        </p>
      ) : (
        <div style={styles.grid}>
          {rooms.map(room => (
            <RoomCard 
              key={room.id} 
              room={room} 
              showActions={true}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  heading: {
    color: '#2c3e50',
    marginBottom: '2rem',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
  },
  noRooms: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    marginTop: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
};

export default MyRooms;