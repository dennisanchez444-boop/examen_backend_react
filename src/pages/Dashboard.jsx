import { useEffect, useState } from 'react';
import ProyectoForm from './ProyectoForm';

export default function Dashboard({ role }) {
    const [proyectos, setProyectos] = useState([]);
    const [vista, setVista] = useState('ver'); 
    
    const cargarProyectos = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:8080/api/proyectos', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            if (response.ok) {
                const data = await response.json();
                setProyectos(data);
            }
        } catch (error) {
            console.error("Error cargando los proyectos", error);
        }
    };

    useEffect(() => {
        cargarProyectos();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <button onClick={() => setVista('ver')} style={{ padding: '10px' }}>Ver Lista</button>
                {role === 'ADMIN' && <button onClick={() => setVista('gestionar')} style={{ padding: '10px' }}>Registrar Nuevo</button>}
            </div>

            {vista === 'ver' ? (
                <div style={{ overflowX: 'auto' }}>
                    <h2>Catálogo de Proyectos</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                        <thead>
                            <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Nombre</th>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Descripción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {proyectos.map((p) => (
                                <tr key={p.id}>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.id}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.nombre}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.descripcion}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <ProyectoForm onProyectoCreado={() => { setVista('ver'); cargarProyectos(); }} />
            )}
        </div>
    );
}