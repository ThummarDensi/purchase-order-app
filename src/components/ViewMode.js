import React from 'react';

const ViewMode = ({ formData, onReset, mockTalents }) => {
  return (
    <div className="view-mode container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-primary">
              <i className="fas fa-file-invoice me-2"></i>
              Purchase Order | View
            </h2>
            <button className="btn btn-primary" onClick={onReset}>
              <i className="fas fa-plus me-2"></i>
              Create New PO
            </button>
          </div>
        </div>
      </div>

      <div className="success-message alert alert-success mb-4">
        <h4 className="alert-heading">
          <i className="fas fa-check-circle me-2"></i>
          Purchase Order Submitted Successfully!
        </h4>
        <p className="mb-0">Your purchase order has been created and saved.</p>
      </div>

      {/* Purchase Order Details */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">
            <i className="fas fa-clipboard-list me-2"></i>
            Purchase Order Details
          </h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Client Name:</strong> 
              <div className="readonly-field mt-1">{formData.clientName || 'N/A'}</div>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Purchase Order Type:</strong>
              <div className="readonly-field mt-1">{formData.poType || 'N/A'}</div>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Purchase Order No:</strong>
              <div className="readonly-field mt-1">{formData.poNumber || 'N/A'}</div>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Received On:</strong>
              <div className="readonly-field mt-1">{formData.receivedOn || 'N/A'}</div>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Received From:</strong>
              <div className="readonly-field mt-1">
                {formData.receivedFrom.name || 'N/A'} 
                {formData.receivedFrom.email && ` (${formData.receivedFrom.email})`}
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <strong>PO Dates:</strong>
              <div className="readonly-field mt-1">
                {formData.poStartDate || 'N/A'} to {formData.poEndDate || 'N/A'}
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Budget:</strong>
              <div className="readonly-field mt-1">
                {formData.budget ? `${formData.budget} ${formData.currency}` : 'N/A'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Talent Details */}
      <div className="card shadow-sm">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">
            <i className="fas fa-users me-2"></i>
            Talent Details
          </h5>
        </div>
        <div className="card-body">
          {formData.talents.map((talent, index) => (
            <div key={index} className="talent-section-view mb-4 p-3 border rounded">
              <h6 className="text-success">Talent Section {index + 1}</h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <strong>Job Title:</strong>
                  <div className="readonly-field mt-1">{talent.jobTitle || 'N/A'}</div>
                </div>
                <div className="col-md-6 mb-3">
                  <strong>REQ ID:</strong>
                  <div className="readonly-field mt-1">{talent.reqId || 'N/A'}</div>
                </div>
                <div className="col-12 mb-3">
                  <strong>Selected Talents:</strong>
                  <div className="readonly-field mt-1">
                    {talent.selectedTalents.length > 0 ? 
                      talent.selectedTalents.map(id => {
                        const talentObj = Object.values(mockTalents)
                          .flat()
                          .find(t => t.id === id);
                        return talentObj ? `${talentObj.name} (${talentObj.email})` : '';
                      }).join(', ') : 
                      'No talents selected'
                    }
                  </div>
                </div>
                {(talent.billRate || talent.standardTimeBit || talent.overTimeBit) && (
                  <div className="col-12 mb-3">
                    <strong>Rates:</strong>
                    <div className="ms-3 mt-1">
                      {talent.billRate && <div className="readonly-field mb-1">Bill Rate: {talent.billRate} USD</div>}
                      {talent.standardTimeBit && <div className="readonly-field mb-1">Standard Time Bit: {talent.standardTimeBit} USD</div>}
                      {talent.overTimeBit && <div className="readonly-field">Over Time Bit: {talent.overTimeBit} USD</div>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewMode;