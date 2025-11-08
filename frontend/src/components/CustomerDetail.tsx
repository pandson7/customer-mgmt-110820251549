import React from 'react';
import { Customer } from '../services/customerService';

interface CustomerDetailProps {
  customer: Customer;
  onEdit: () => void;
  onDelete: () => void;
  onBack: () => void;
}

const CustomerDetail: React.FC<CustomerDetailProps> = ({ customer, onEdit, onDelete, onBack }) => {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Customer Details</h2>
        <button
          onClick={onBack}
          style={{
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← Back to List
        </button>
      </div>

      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #dee2e6'
      }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Name:</label>
          <div style={{ fontSize: '18px', marginTop: '5px' }}>{customer.name}</div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Email:</label>
          <div style={{ fontSize: '16px', marginTop: '5px' }}>{customer.email}</div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Phone:</label>
          <div style={{ fontSize: '16px', marginTop: '5px' }}>{customer.phone || 'Not provided'}</div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Address:</label>
          <div style={{ fontSize: '16px', marginTop: '5px', whiteSpace: 'pre-wrap' }}>
            {customer.address || 'Not provided'}
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Registration Date:</label>
          <div style={{ fontSize: '16px', marginTop: '5px' }}>{customer.registration_date}</div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Customer ID:</label>
          <div style={{ fontSize: '14px', marginTop: '5px', fontFamily: 'monospace', color: '#6c757d' }}>
            {customer.customer_id}
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Created:</label>
          <div style={{ fontSize: '14px', marginTop: '5px', color: '#6c757d' }}>
            {new Date(customer.created_at).toLocaleString()}
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold', color: '#495057' }}>Last Updated:</label>
          <div style={{ fontSize: '14px', marginTop: '5px', color: '#6c757d' }}>
            {new Date(customer.updated_at).toLocaleString()}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            onClick={onEdit}
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Edit Customer
          </button>
          <button
            onClick={onDelete}
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Delete Customer
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetail;
