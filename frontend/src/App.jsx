import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './componets/Sidebar'; // Corregido el typo de 'componets' si fuera necesario
import PageLogin from './Page/PageLogin';
import PageRegistro from './Page/PageRegistro';
import AgregarSalon from './Page/AgregarSalon';
import AgregarBartender from './Page/AgregarBartender';
import AgregarDj from './Page/AgregarDj';
import AgregarCliente from './Page/AgregarCliente';
import PaginaReserva from './Page/PaginaReserva';
import { useAuth } from './Context/AuthContext';

function App() {
  const location = useLocation();
  const { token } = useAuth();
  
  const isPublicRoute = ['/login', '/registro'].includes(location.pathname);

  return (
    <div className="flex min-h-screen bg-[#0a0a0b]">
      {/* El Sidebar se muestra globalmente aquí si hay token */}
      {token && !isPublicRoute && <Sidebar />}
      
      <main className="flex-1">
        <Routes>
          <Route path="/login" element={<PageLogin />} />
          <Route path="/registro" element={<PageRegistro />} />

          {/* Rutas Protegidas */}
          <Route path="/salones" element={token ? <AgregarSalon /> : <Navigate to="/registro" />} />
          <Route path="/agregar-salon" element={token ? <AgregarSalon /> : <Navigate to="/registro" />} />
          <Route path="/agregar-bartender" element={token ? <AgregarBartender /> : <Navigate to="/registro" />} />
          <Route path="/agregar-dj" element={token ? <AgregarDj /> : <Navigate to="/registro" />} />
          <Route path="/agregar-cliente" element={token ? <AgregarCliente /> : <Navigate to="/registro" />} />
          
          {/* AQUÍ SUSTITUIMOS EL DIV POR TU COMPONENTE */}
          <Route path="/reservas" element={token ? <PaginaReserva /> : <Navigate to="/registro" />} />

          <Route path="/" element={<Navigate to={token ? "/salones" : "/registro"} />} />
          <Route path="*" element={<Navigate to={token ? "/salones" : "/registro"} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;