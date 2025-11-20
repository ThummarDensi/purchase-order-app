import React from 'react';
import PurchaseOrderForm from './components/PurchaseOrderForm';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container-fluid">
        <PurchaseOrderForm />
      </div>
    </div>
  );
}

export default App;