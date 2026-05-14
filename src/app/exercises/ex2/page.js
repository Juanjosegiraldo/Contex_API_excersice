"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Simple validation logic
  const isEmailValid = formData.email.includes('@');
  const isPasswordValid = formData.password.length >= 8;
  const doPasswordsMatch = formData.password === formData.confirmPassword;
  
  // The form is valid if all fields have value and pass the rules
  const isFormValid = 
    formData.name.trim() !== '' && 
    isEmailValid && 
    isPasswordValid && 
    doPasswordsMatch;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setSubmittedData({
        name: formData.name,
        email: formData.email
      });
      // Clear form after submit
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    }
  };

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>2. Register Form</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div className="input-group">
          <label>Nombre</label>
          <input 
            className="input"
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="Tu nombre"
          />
        </div>

        <div className="input-group">
          <label>Correo electrónico</label>
          <input 
            className="input"
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="ejemplo@correo.com"
          />
          {!isEmailValid && formData.email.length > 0 && (
            <span className="error-text">El correo debe contener @</span>
          )}
        </div>

        <div className="input-group">
          <label>Contraseña</label>
          <input 
            className="input"
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            placeholder="Mínimo 8 caracteres"
          />
          {!isPasswordValid && formData.password.length > 0 && (
            <span className="error-text">La contraseña debe tener mínimo 8 caracteres</span>
          )}
        </div>

        <div className="input-group">
          <label>Confirmar contraseña</label>
          <input 
            className="input"
            type="password" 
            name="confirmPassword" 
            value={formData.confirmPassword} 
            onChange={handleChange} 
            placeholder="Repite la contraseña"
          />
          {!doPasswordsMatch && formData.confirmPassword.length > 0 && (
            <span className="error-text">Las contraseñas no coinciden</span>
          )}
        </div>

        <button type="submit" className="btn" disabled={!isFormValid} style={{ width: '100%', marginTop: '1rem' }}>
          Registrarse
        </button>
      </form>

      {submittedData && (
        <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(74, 222, 128, 0.1)', borderRadius: '8px' }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Registro Exitoso!</h3>
          <p><strong>Nombre:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
        </div>
      )}
    </div>
  );
}
