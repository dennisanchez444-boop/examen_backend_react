import { useState } from 'react';

export default function ProyectoForm({ onProyectoCreado }) {
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        const response = await fetch('http://localhost:8080/api/proyectos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ nombre, descripcion })
        });

        // 2.2) Captura explícita de violación de seguridad HTTP 403 Forbidden
        if (response.status === 403) {
            alert("⚠️ ALERTA DE SEGURIDAD: No posee autorizaciones ni rol de ADMINISTRADOR para registrar proyectos.");
            return;
        }

        if (response.ok) {
            alert("Proyecto registrado exitosamente.");
            onProyectoCreado();
        } else {
            alert("Ocurrió un error inesperado en el servidor.");
        }
    };

    return (
        <div style={{ maxWidth: '500px', padding: '20px', border: '1px solid #eee', borderRadius: '5px' }}>
            <h3>Registrar Proyecto (Exclusivo ADMIN)</h3>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block' }}>Nombre del Proyecto:</label>
                    <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block' }}>Descripción:</label>
                    <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Guardar Proyecto
                </button>
            </form>
        </div>
    );
}