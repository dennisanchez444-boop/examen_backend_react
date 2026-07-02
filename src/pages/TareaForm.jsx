import React, { useState } from 'react';

export default function TareaForm({ onTareaCreada }) {
  const [titulo, setTitulo] = useState('');
  const [prioridad, setPrioridad] = useState('MEDIA');
  const [errorServidor, setErrorServidor] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServidor('');
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:8080/api/tareas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ titulo, prioridad })
      });

      if (response.status === 201) {
        alert("Tarea registrada con prioridad válida.");
        onTareaCreada();
      } else if (response.status === 400) {
        // Atrapa exactamente la respuesta {"error": "Prioridad no válida"} de Spring Boot
        const errData = await response.json();
        setErrorServidor(errData.error);
      }
    } catch (error) {
      setErrorServidor("Error de red con el servidor.");
    }
  };

  return (
    <div style={{ maxWidth: '500px', padding: '20px', border: '1px solid #ccc', borderRadius: '6px' }}>
      <h3>Crear Nueva Tarea ( ADMIN )</h3>
      {errorServidor && <div style={{ color: 'red', background: '#fde8e8', padding: '10px', marginBottom: '10px', borderRadius: '4px' }}>⚠️ Error del Servidor: {errorServidor}</div>}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '12px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Título de Tarea:</label>
          <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Prioridad del Sistema:</label>
          <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)} style={{ width: '100%', padding: '8px' }}>
            <option value="ALTA">ALTA</option>
            <option value="MEDIA">MEDIA</option>
            <option value="BAJA">BAJA</option>
            <option value="URGENTE">PROBAR ERROR (URGENTE)</option>
          </select>
        </div>
        <button type="submit" style={{ padding: '10px 20px', background: '#e67e22', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Guardar Tarea
        </button>
      </form>
    </div>
  );
}