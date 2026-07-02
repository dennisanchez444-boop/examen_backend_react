import React, { useState } from 'react';

export default function ProyectoForm({ onProyectoCreado }) {
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        
        // Formateamos la fecha de hoy en formato YYYY-MM-DD para acoplar al LocalDate de Spring Boot
        const fechaHoy = new Date().toISOString().split('T')[0];

        try {
            const response = await fetch('http://localhost:8080/api/proyectos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ 
                    nombre, 
                    descripcion, 
                    fechaInicio: fechaHoy 
                })
            });

            if (response.status === 201 || response.ok) {
                alert("¡Proyecto integrado al ecosistema exitosamente!");
                setNombre('');
                setDescripcion('');
                onProyectoCreado(); 
            }else {
                alert("Ocurrió un problema de validación de datos en el servidor.");
            }
        } catch (error) {
            console.error("Error en la conexión con el servidor", error);
            alert("No se pudo establecer comunicación con el backend.");
        }
    };

    return (
        <div style={{ maxWidth: '500px', padding: '20px', border: '1px solid #ccc', borderRadius: '6px', background: '#fafafa' }}>
            <h3>Registrar Proyecto (Exclusivo ADMIN)</h3>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Nombre del Proyecto:</label>
                    <input 
                        type="text" 
                        value={nombre} 
                        onChange={(e) => setNombre(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} 
                    />
                </div>
                <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Descripción:</label>
                    <textarea 
                        value={descripcion} 
                        onChange={(e) => setDescripcion(e.target.value)} // <-- CORREGIDO: Un solo onChange limpio
                        required 
                        style={{ width: '100%', padding: '8px', minHeight: '80px', boxSizing: 'border-box' }} 
                    />
                </div>
                <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Guardar Proyecto
                </button>
            </form>
        </div>
    );
}