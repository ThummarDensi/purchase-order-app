import React, { useState, useEffect } from 'react';
import TalentSection from './TalentSection';
import ViewMode from './ViewMode';

// Mock data for dropdowns
const clients = ['Colabens - Colabens.hc', 'TechNova Solutions Inc.', 'Digital Dynamics LLC'];
const poTypes = ['Group PO', 'Individual PO'];
const currencies = ['USD - Dollars ($)', 'EUR - Euros (€)', 'GBP - Pounds (£)'];
const jobTitles = ['Application Development', 'Business Administrator', 'Software Engineer', 'Project Manager'];

// Mock talent data
const mockTalents = {
  'Application Development': [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ],
  'Business Administrator': [
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com' }
  ],
  'Software Engineer': [
    { id: 5, name: 'David Brown', email: 'david@example.com' },
    { id: 6, name: 'Emily Davis', email: 'emily@example.com' }
  ],
  'Project Manager': [
    { id: 7, name: 'Michael Wilson', email: 'michael@example.com' },
    { id: 8, name: 'Sarah Johnson', email: 'sarahj@example.com' }
  ]
};

const PurchaseOrderForm = () => {
  // Form state
  const [formData, setFormData] = useState({
    clientName: '',
    poType: '',
    poNumber: '',
    receivedOn: '',
    receivedFrom: { name: '', email: '' },
    poStartDate: '',
    poEndDate: '',
    budget: '',
    currency: 'USD - Dollars ($)',
    talents: [{
      jobTitle: '',
      reqId: '',
      billRate: '',
      standardTimeBit: '',
      overTimeBit: '',
      selectedTalents: []
    }]
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [availableJobTitles, setAvailableJobTitles] = useState([]);

  // Update job titles based on client selection
  useEffect(() => {
    if (formData.clientName) {
      // In real app, this would be an API call filtered by client
      setAvailableJobTitles(jobTitles);
    } else {
      setAvailableJobTitles([]);
    }
  }, [formData.clientName]); // Fixed: removed jobTitles from dependencies

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle received from changes
  const handleReceivedFromChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      receivedFrom: {
        ...prev.receivedFrom,
        [name]: value
      }
    }));
    
    // Clear error when user starts typing
    if (errors[`receivedFrom.${name}`]) {
      setErrors(prev => ({ ...prev, [`receivedFrom.${name}`]: '' }));
    }
  };

  // Handle talent section changes
  const handleTalentChange = (index, talentData) => {
    setFormData(prev => {
      const updatedTalents = [...prev.talents];
      updatedTalents[index] = talentData;
      return { ...prev, talents: updatedTalents };
    });
  };

  // Add new talent section
  const addTalentSection = () => {
    if (formData.poType === 'Group PO') {
      setFormData(prev => ({
        ...prev,
        talents: [...prev.talents, {
          jobTitle: '',
          reqId: '',
          billRate: '',
          standardTimeBit: '',
          overTimeBit: '',
          selectedTalents: []
        }]
      }));
    }
  };

  // Remove talent section
  const removeTalentSection = (index) => {
    if (formData.talents.length > 1) {
      setFormData(prev => ({
        ...prev,
        talents: prev.talents.filter((_, i) => i !== index)
      }));
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    // Purchase Order Details validation
    if (!formData.clientName) newErrors.clientName = 'Client Name is required';
    if (!formData.poType) newErrors.poType = 'Purchase Order Type is required';
    if (!formData.poNumber) newErrors.poNumber = 'Purchase Order Number is required';
    if (!formData.receivedOn) newErrors.receivedOn = 'Received On date is required';
    if (!formData.receivedFrom.name) newErrors['receivedFrom.name'] = 'Received From Name is required';
    if (!formData.receivedFrom.email) newErrors['receivedFrom.email'] = 'Received From Email is required';
    
    // Email format validation
    if (formData.receivedFrom.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.receivedFrom.email)) {
      newErrors['receivedFrom.email'] = 'Please enter a valid email address';
    }
    
    if (!formData.poStartDate) newErrors.poStartDate = 'PO Start Date is required';
    if (!formData.poEndDate) newErrors.poEndDate = 'PO End Date is required';
    
    // Date validation
    if (formData.poStartDate && formData.poEndDate && new Date(formData.poEndDate) <= new Date(formData.poStartDate)) {
      newErrors.poEndDate = 'PO End Date must be after PO Start Date';
    }

    // Budget validation
    if (!formData.budget) {
      newErrors.budget = 'Budget is required';
    } else if (!/^\d{1,5}$/.test(formData.budget)) {
      newErrors.budget = 'Budget must be a number with maximum 5 digits';
    } else if (parseInt(formData.budget) <= 0) {
      newErrors.budget = 'Budget must be greater than 0';
    }

    // Talent validation
    let totalSelectedTalents = 0;
    formData.talents.forEach((talent, index) => {
      if (!talent.jobTitle) newErrors[`talent${index}JobTitle`] = 'Job Title is required';
      if (!talent.reqId) newErrors[`talent${index}ReqId`] = 'REQ ID is required';
      
      // Talent selection validation
      if (formData.poType === 'Individual PO' && talent.selectedTalents.length !== 1) {
        newErrors[`talent${index}Selection`] = 'Individual PO requires exactly one talent';
      } else if (formData.poType === 'Group PO' && talent.selectedTalents.length < 2) {
        newErrors[`talent${index}Selection`] = 'Group PO requires at least two talents';
      }
      
      totalSelectedTalents += talent.selectedTalents.length;
    });

    // Additional validation for Individual PO to ensure only one talent total
    if (formData.poType === 'Individual PO' && totalSelectedTalents > 1) {
      newErrors.poType = 'Individual PO can only have one talent across all sections';
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length === 0) {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
    } else {
      setErrors(formErrors);
      // Scroll to first error
      const firstErrorKey = Object.keys(formErrors)[0];
      const element = document.querySelector(`[name="${firstErrorKey}"]`) || 
                     document.querySelector(`.is-invalid`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Handle reset
  const handleReset = () => {
    setFormData({
      clientName: '',
      poType: '',
      poNumber: '',
      receivedOn: '',
      receivedFrom: { name: '', email: '' },
      poStartDate: '',
      poEndDate: '',
      budget: '',
      currency: 'USD - Dollars ($)',
      talents: [{
        jobTitle: '',
        reqId: '',
        billRate: '',
        standardTimeBit: '',
        overTimeBit: '',
        selectedTalents: []
      }]
    });
    setErrors({});
    setIsSubmitted(false);
  };

  // If form is submitted, show read-only view
  if (isSubmitted) {
    return <ViewMode formData={formData} onReset={handleReset} mockTalents={mockTalents} />;
  }

  return (
    <div className="purchase-order-form container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4 text-primary">
            <i className="fas fa-file-invoice me-2"></i>
            Purchase Order | New
          </h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Purchase Order Details Section */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">
              <i className="fas fa-clipboard-list me-2"></i>
              Purchase Order Details
            </h5>
          </div>
          <div className="card-body">
            <div className="row g-3">
              {/* Client Name */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Client Name <span className="text-danger">*</span>
                </label>
                <select
                  className={`form-select ${errors.clientName ? 'is-invalid' : ''}`}
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Client</option>
                  {clients.map((client, index) => (
                    <option key={index} value={client}>{client}</option>
                  ))}
                </select>
                {errors.clientName && (
                  <div className="invalid-feedback d-block">{errors.clientName}</div>
                )}
              </div>

              {/* Purchase Order Type */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Purchase Order Type <span className="text-danger">*</span>
                </label>
                <select
                  className={`form-select ${errors.poType ? 'is-invalid' : ''}`}
                  name="poType"
                  value={formData.poType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Type</option>
                  {poTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
                {errors.poType && (
                  <div className="invalid-feedback d-block">{errors.poType}</div>
                )}
              </div>

              {/* Purchase Order Number */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Purchase Order No <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.poNumber ? 'is-invalid' : ''}`}
                  name="poNumber"
                  value={formData.poNumber}
                  onChange={handleInputChange}
                  placeholder="Enter PO Number"
                  required
                />
                {errors.poNumber && (
                  <div className="invalid-feedback d-block">{errors.poNumber}</div>
                )}
              </div>

              {/* Received On */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Received On <span className="text-danger">*</span>
                </label>
                <input
                  type="date"
                  className={`form-control ${errors.receivedOn ? 'is-invalid' : ''}`}
                  name="receivedOn"
                  value={formData.receivedOn}
                  onChange={handleInputChange}
                  required
                />
                {errors.receivedOn && (
                  <div className="invalid-feedback d-block">{errors.receivedOn}</div>
                )}
              </div>

              {/* Received From */}
              <div className="col-12">
                <label className="form-label fw-semibold">
                  Received From <span className="text-danger">*</span>
                </label>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className={`form-control ${errors['receivedFrom.name'] ? 'is-invalid' : ''}`}
                      name="name"
                      value={formData.receivedFrom.name}
                      onChange={handleReceivedFromChange}
                      placeholder="Full Name"
                      required
                    />
                    {errors['receivedFrom.name'] && (
                      <div className="invalid-feedback d-block">{errors['receivedFrom.name']}</div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      className={`form-control ${errors['receivedFrom.email'] ? 'is-invalid' : ''}`}
                      name="email"
                      value={formData.receivedFrom.email}
                      onChange={handleReceivedFromChange}
                      placeholder="email@example.com"
                      required
                    />
                    {errors['receivedFrom.email'] && (
                      <div className="invalid-feedback d-block">{errors['receivedFrom.email']}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* PO Start Date and End Date */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  PO Start Date <span className="text-danger">*</span>
                </label>
                <input
                  type="date"
                  className={`form-control ${errors.poStartDate ? 'is-invalid' : ''}`}
                  name="poStartDate"
                  value={formData.poStartDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
                {errors.poStartDate && (
                  <div className="invalid-feedback d-block">{errors.poStartDate}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  PO End Date <span className="text-danger">*</span>
                </label>
                <input
                  type="date"
                  className={`form-control ${errors.poEndDate ? 'is-invalid' : ''}`}
                  name="poEndDate"
                  value={formData.poEndDate}
                  onChange={handleInputChange}
                  min={formData.poStartDate || new Date().toISOString().split('T')[0]}
                  required
                />
                {errors.poEndDate && (
                  <div className="invalid-feedback d-block">{errors.poEndDate}</div>
                )}
              </div>

              {/* Budget and Currency */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Budget <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className={`form-control budget-input ${errors.budget ? 'is-invalid' : ''}`}
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="1"
                    max="99999"
                    required
                  />
                  <select
                    className="form-select currency-select"
                    name="currency"
                    value={formData.currency}
                    onChange={handleInputChange}
                    style={{ maxWidth: '200px' }}
                  >
                    {currencies.map((currency, index) => (
                      <option key={index} value={currency}>{currency}</option>
                    ))}
                  </select>
                  {errors.budget && (
                    <div className="invalid-feedback d-block">{errors.budget}</div>
                  )}
                </div>
                <div className="form-text">Maximum 5 digits allowed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Talent Details Section */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header bg-success text-white">
            <h5 className="mb-0">
              <i className="fas fa-users me-2"></i>
              Talent Details
            </h5>
          </div>
          <div className="card-body">
            {formData.talents.map((talent, index) => (
              <TalentSection
                key={index}
                index={index}
                talent={talent}
                formData={formData}
                errors={errors}
                mockTalents={mockTalents}
                availableJobTitles={availableJobTitles}
                onChange={handleTalentChange}
                onRemove={removeTalentSection}
                showRemove={formData.talents.length > 1}
              />
            ))}
            
            {/* Add Another button - only show for Group PO */}
            {formData.poType === 'Group PO' && (
              <div className="row mt-3">
                <div className="col-12">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={addTalentSection}
                  >
                    <i className="fas fa-plus me-2"></i>
                    Add Another Talent Section
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="row">
          <div className="col-12">
            <div className="d-flex gap-2 justify-content-end">
              <button 
                type="button" 
                className="btn btn-secondary px-4"
                onClick={handleReset}
              >
                <i className="fas fa-redo me-2"></i>
                Reset
              </button>
              <button 
                type="submit" 
                className="btn btn-primary px-4"
              >
                <i className="fas fa-save me-2"></i>
                Save Purchase Order
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PurchaseOrderForm;