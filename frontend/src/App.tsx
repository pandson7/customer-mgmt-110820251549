import React, { useState } from 'react';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import CustomerDetail from './components/CustomerDetail';
import DeleteConfirmation from './components/DeleteConfirmation';
import { Customer } from './services/customerService';
import './App.css';

type View = 'list' | 'form' | 'detail' | 'delete';

function App() {
  const [currentView, setCurrentView] = useState<View>('list');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentView('detail');
  };

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentView('form');
  };

  const handleDeleteCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentView('delete');
  };

  const handleCreateNew = () => {
    setSelectedCustomer(null);
    setCurrentView('form');
  };

  const handleSave = () => {
    setCurrentView('list');
    setSelectedCustomer(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleCancel = () => {
    setCurrentView('list');
    setSelectedCustomer(null);
  };

  const handleDeleteConfirm = () => {
    setCurrentView('list');
    setSelectedCustomer(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedCustomer(null);
  };

  return (
    <div className="App">
      {currentView === 'list' && (
        <CustomerList
          onSelectCustomer={handleSelectCustomer}
          onEditCustomer={handleEditCustomer}
          onDeleteCustomer={handleDeleteCustomer}
          onCreateNew={handleCreateNew}
          refreshTrigger={refreshTrigger}
        />
      )}

      {currentView === 'form' && (
        <CustomerForm
          customer={selectedCustomer || undefined}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {currentView === 'detail' && selectedCustomer && (
        <CustomerDetail
          customer={selectedCustomer}
          onEdit={() => handleEditCustomer(selectedCustomer)}
          onDelete={() => handleDeleteCustomer(selectedCustomer)}
          onBack={handleBack}
        />
      )}

      {currentView === 'delete' && selectedCustomer && (
        <DeleteConfirmation
          customer={selectedCustomer}
          onConfirm={handleDeleteConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;
