import React, { useState } from "react";
import LoginForm from "../Page/login.jsx";
import "../Styles/style.css";

export default function App() {
  const [modalData, setModalData] = useState(null);

 
  function handleLogin(username, password) {
    setModalData({ username, password });
  }

  function closeModal() {
    setModalData(null);
  }

  return (
    <div className="app-container">
      <LoginForm onLogin={handleLogin} />

     
      {modalData && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Welcome, {modalData.username}🎉 </h2>
            <p className="modal-subtitle">Account Information :</p>
            <p>Username: <strong>{modalData.username}</strong></p>
            <p>Password: <strong>{modalData.password}</strong></p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
