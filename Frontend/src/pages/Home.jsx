import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard';
import RoomFilter from '../components/RoomFilter';
import { roomAPI } from '../services/api';

const Home = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRooms = async (filters = {}) => {
    setLoading(true);
    try {
      const response = await roomAPI.getAllRooms(filters);
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Find Your Perfect Room</h1>
      <RoomFilter onFilter={fetchRooms} />
      {loading ? (
        <p style={styles.loading}>Loading rooms...</p>
      ) : rooms.length === 0 ? (
        <p style={styles.noRooms}>No rooms found. Try adjusting your filters.</p>
      ) : (
        <div style={styles.grid}>
          {rooms.map(room => (
            <RoomCard key={room.id} room={room} />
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
    textAlign: 'center',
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

export default Home;
