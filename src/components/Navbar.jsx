import React from 'react';

export default function Navbar({ role, onLogout, setVistaActual }) {

    const handleLogoutClick = async () => {
        const token = localStorage.getItem('token');
        try {
            // Intenta avisar al backend de la invalidación del Token (Lista Negra)
            await fetch('http://localhost:8080/api/auth/logout', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
        } catch (error) {
            console.error("Error al revocar token en servidor", error);
        } finally {
            // Garantizar limpieza absoluta del estado local pase lo que pase
            localStorage.clear();
            onLogout();
        }
    };

    return (
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#333', color: 'white', alignItems: 'center' }}>
            <h3>Ecosistema Proyectos</h3>
            <div style={{ display: 'flex', gap: '20px' }}>
                {/* Renderizado condicional basado en roles */}
                {(role === 'USER' || role === 'ADMIN') && (
                    <button onClick={() => setVistaActual('ver')} style={{ background: 'none', color: 'white', border: 'none', cursor: 'pointer' }}>
                        Ver Proyectos
                    </button>
                )}

                {role === 'ADMIN' && (
                    <>
                        <button onClick={() => setVistaActual('gestionar')} style={{ background: 'none', color: 'white', border: 'none', cursor: 'pointer' }}>
                            Gestionar Proyectos
                        </button>
                        <button onClick={() => setVistaActual('tareas')} style={{ background: 'none', color: 'white', border: 'none', cursor: 'pointer' }}>
                            Crear Tareas
                        </button>
                    </>
                )}
            </div>
            <button onClick={handleLogoutClick} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
                Cerrar Sesión (Logout)
            </button>
        </nav>
    );
}