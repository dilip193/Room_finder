import React, { useState } from 'react';

const RoomFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    location: '',
    min_price: '',
    max_price: '',
    property_type: '',
    tenant_preference: '',
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    setFilters({
      location: '',
      min_price: '',
      max_price: '',
      property_type: '',
      tenant_preference: '',
    });
    onFilter({});
  };

  return (
    <div style={styles.filterContainer}>
      <h3 style={styles.title}>Filter Rooms</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={filters.location}
          onChange={handleChange}
          style={styles.input}
        />
        <div style={styles.priceRow}>
          <input
            type="number"
            name="min_price"
            placeholder="Min Price"
            value={filters.min_price}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="number"
            name="max_price"
            placeholder="Max Price"
            value={filters.max_price}
            onChange={handleChange}
            style={styles.input}
          />
        </div>
        <select
          name="property_type"
          value={filters.property_type}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="">All Property Types</option>
          <option value="1 BHK">1 BHK</option>
          <option value="2 BHK">2 BHK</option>
          <option value="3 BHK">3 BHK</option>
          <option value="1 Bed">1 Bed</option>
          <option value="2 Bed">2 Bed</option>
          <option value="3 Bed">3 Bed</option>
        </select>
        <select
          name="tenant_preference"
          value={filters.tenant_preference}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="">All Tenants</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Family">Family</option>
          <option value="Girls">Girls</option>
          <option value="Working Professional">Working Professional</option>
        </select>
        <div style={styles.buttonRow}>
          <button type="submit" style={styles.submitBtn}>
            Apply Filters
          </button>
          <button type="button" onClick={handleReset} style={styles.resetBtn}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  filterContainer: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  title: {
    margin: '0 0 1rem 0',
    color: '#2c3e50',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    width: '100%',
  },
  select: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  priceRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  buttonRow: {
    display: 'flex',
    gap: '1rem',
  },
  submitBtn: {
    flex: 1,
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  resetBtn: {
    flex: 1,
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default RoomFilter;

