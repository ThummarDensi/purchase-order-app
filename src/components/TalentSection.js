import React from 'react';

const TalentSection = ({
  index,
  talent,
  formData,
  errors,
  mockTalents,
  availableJobTitles,
  onChange,
  onRemove,
  showRemove
}) => {

  const handleTalentInputChange = (e) => {
    const { name, value } = e.target;
    const updatedTalent = { ...talent, [name]: value };
    
    // Auto-fill REQ ID when job title is selected
    if (name === 'jobTitle' && value) {
      updatedTalent.reqId = `REQ-${value.substring(0, 3).toUpperCase()}-${Date.now()}`;
    }
    
    onChange(index, updatedTalent);
  };

  const handleTalentSelection = (talentId) => {
    const updatedSelectedTalents = talent.selectedTalents.includes(talentId)
      ? talent.selectedTalents.filter(id => id !== talentId)
      : [...talent.selectedTalents, talentId];

    // Enforce Individual PO limit
    if (formData.poType === 'Individual PO' && updatedSelectedTalents.length > 1) {
      return; // Don't allow multiple selections for Individual PO
    }

    onChange(index, {
      ...talent,
      selectedTalents: updatedSelectedTalents
    });
  };

  const handleRateChange = (e) => {
    const { name, value } = e.target;
    onChange(index, {
      ...talent,
      [name]: value
    });
  };

  const availableTalents = talent.jobTitle ? (mockTalents[talent.jobTitle] || []) : [];

  return (
    <div className="talent-section mb-4 p-3 border rounded">
      <div className="row g-3">
        {/* Section Header */}
        <div className="col-12 d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Talent Section {index + 1}</h6>
          {showRemove && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onRemove(index)}
            >
              Remove
            </button>
          )}
        </div>

        {/* Job Title */}
        <div className="col-md-6">
          <label className="form-label">
            Job Title / REQ Name <span className="text-danger">*</span>
          </label>
          <select
            className={`form-select ${errors[`talent${index}JobTitle`] ? 'is-invalid' : ''}`}
            name="jobTitle"
            value={talent.jobTitle}
            onChange={handleTalentInputChange}
          >
            <option value="">Select Job Title</option>
            {availableJobTitles.map((title, idx) => (
              <option key={idx} value={title}>{title}</option>
            ))}
          </select>
          {errors[`talent${index}JobTitle`] && (
            <div className="invalid-feedback">{errors[`talent${index}JobTitle`]}</div>
          )}
        </div>

        {/* REQ ID */}
        <div className="col-md-6">
          <label className="form-label">
            REQID / Assignment ID <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors[`talent${index}ReqId`] ? 'is-invalid' : ''}`}
            name="reqId"
            value={talent.reqId}
            onChange={handleTalentInputChange}
            placeholder="Auto-filled when Job Title is selected"
            readOnly
          />
          {errors[`talent${index}ReqId`] && (
            <div className="invalid-feedback">{errors[`talent${index}ReqId`]}</div>
          )}
        </div>

        {/* Talent Selection */}
        {talent.jobTitle && (
          <div className="col-12">
            <label className="form-label">
              Select Talents <span className="text-danger">*</span>
              <small className="text-muted ms-2">
                {formData.poType === 'Individual PO' ? '(Select exactly one)' : '(Select at least two)'}
              </small>
            </label>
            
            {errors[`talent${index}Selection`] && (
              <div className="alert alert-danger small">{errors[`talent${index}Selection`]}</div>
            )}

            <div className="row g-2">
              {availableTalents.map(availTalent => (
                <div key={availTalent.id} className="col-md-6">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={talent.selectedTalents.includes(availTalent.id)}
                      onChange={() => handleTalentSelection(availTalent.id)}
                      disabled={
                        formData.poType === 'Individual PO' && 
                        talent.selectedTalents.length === 1 && 
                        !talent.selectedTalents.includes(availTalent.id)
                      }
                    />
                    <label className="form-check-label">
                      {availTalent.name} ({availTalent.email})
                    </label>
                  </div>
                </div>
              ))}
            </div>

            {/* Rate Information for Selected Talents */}
            {talent.selectedTalents.length > 0 && (
              <div className="mt-3 p-3 bg-light rounded">
                <h6 className="mb-3">Rate Information</h6>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label">Bill Rate</label>
                    <div className="input-group">
                      <input
                        type="number"
                        className="form-control"
                        name="billRate"
                        value={talent.billRate}
                        onChange={handleRateChange}
                        placeholder="Bill Rate"
                      />
                      <span className="input-group-text">USD</span>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Standard Time Bit</label>
                    <div className="input-group">
                      <input
                        type="number"
                        className="form-control"
                        name="standardTimeBit"
                        value={talent.standardTimeBit}
                        onChange={handleRateChange}
                        placeholder="Standard Time Bit"
                      />
                      <span className="input-group-text">USD</span>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Over Time Bit</label>
                    <div className="input-group">
                      <input
                        type="number"
                        className="form-control"
                        name="overTimeBit"
                        value={talent.overTimeBit}
                        onChange={handleRateChange}
                        placeholder="Over Time Bit"
                      />
                      <span className="input-group-text">USD</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TalentSection;