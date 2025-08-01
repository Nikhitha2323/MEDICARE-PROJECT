import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRouter from './routes/AppRouter';
import Toast from './components/Toast'; // Your existing component
import { ToastContainer } from 'react-toastify'; // ✅ Required
import 'react-toastify/dist/ReactToastify.css'; // ✅ Required

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="App">
          <AppRouter />
          <Toast />
          <ToastContainer /> {/* ✅ Add this line here */}
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
