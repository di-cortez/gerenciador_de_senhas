import { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// proteger rotas
// se não tiver token, manda pro login
const PrivateRoute = ({ children }: { children: ReactNode }) => {
    const token = localStorage.getItem('user_token');
    console.log(children);
    return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* rota pública - login */}
        <Route path="/login" element={<Login />} />
        
        {/* rota privada - dashboard */}
        <Route 
            path="/dashboard" 
            element={
                <PrivateRoute>
                    <Dashboard />
                </PrivateRoute>
            } 
        />
        
        {/* rota 404 - notfound */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;