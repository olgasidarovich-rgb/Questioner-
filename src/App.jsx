import { useState } from 'react'
import Modal from './components/Modal'
import './App.css'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(true)

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <div className="app">
      {!isModalOpen && (
        <button className="open-modal-btn" onClick={handleOpenModal}>
          Open Survey
        </button>
      )}
      {isModalOpen && <Modal onClose={handleCloseModal} />}
    </div>
  )
}

export default App

