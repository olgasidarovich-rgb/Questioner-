import { useState } from 'react'
import './Modal.css'

function Modal({ onClose }) {
  const [selectedRelation, setSelectedRelation] = useState('')
  const [otherRelation, setOtherRelation] = useState('')
  const progress = 10 // 5-10% as shown in screenshot

  const handleRelationChange = (value) => {
    setSelectedRelation(value)
    if (value !== 'other') {
      setOtherRelation('')
    }
  }

  const handleNext = () => {
    // Handle next step logic here
    console.log('Selected relation:', selectedRelation)
    if (selectedRelation === 'other') {
      console.log('Other relation:', otherRelation)
    }
  }

  const handleRestart = () => {
    setSelectedRelation('')
    setOtherRelation('')
  }

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-content">
          <h2 className="modal-question">
            * Which of the following best describes your relation to this topic?
          </h2>
          
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="relation"
                value="development"
                checked={selectedRelation === 'development'}
                onChange={() => handleRelationChange('development')}
              />
              <span>Development</span>
            </label>
            
            <label className="radio-option">
              <input
                type="radio"
                name="relation"
                value="customer"
                checked={selectedRelation === 'customer'}
                onChange={() => handleRelationChange('customer')}
              />
              <span>Customer</span>
            </label>
            
            <label className="radio-option">
              <input
                type="radio"
                name="relation"
                value="partners"
                checked={selectedRelation === 'partners'}
                onChange={() => handleRelationChange('partners')}
              />
              <span>Partners</span>
            </label>
            
            <label className="radio-option">
              <input
                type="radio"
                name="relation"
                value="other"
                checked={selectedRelation === 'other'}
                onChange={() => handleRelationChange('other')}
              />
              <span>Other relationship</span>
            </label>
          </div>

          {selectedRelation === 'other' && (
            <input
              type="text"
              className="other-input"
              placeholder=""
              value={otherRelation}
              onChange={(e) => setOtherRelation(e.target.value)}
            />
          )}

          <div className="progress-section">
            <div className="progress-label">Progress</div>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="modal-buttons">
            <button className="btn btn-next" onClick={handleNext}>
              Next
            </button>
            <button className="btn btn-close" onClick={onClose}>
              Close Preview
            </button>
            <button className="btn btn-restart" onClick={handleRestart}>
              Restart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Modal

