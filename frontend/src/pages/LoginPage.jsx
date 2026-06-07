import { useState } from 'react';
import { loginUser } from '../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const data = await loginUser(email, password);

      localStorage.setItem('token', data.token);

      window.location.href = '/dashboard';
    } catch (error) {
  console.log('ERROR COMPLETO:', error);
  console.log('RESPONSE:', error.response);

  alert(
    error?.response?.data?.message ||
    error.message ||
    'Error de acceso'
  );
}
    
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-zinc-950 p-10 rounded-3xl w-full max-w-md">
        <h1 className="text-4xl font-black mb-8 text-center">
          MP ERP
        </h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-2xl bg-zinc-900"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-4 rounded-2xl bg-zinc-900"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            onClick={handleLogin}
            className="w-full bg-emerald-500 text-black font-bold p-4 rounded-2xl"
          >
            Ingresar
          </button>
        </div>
      </div>
    </div>
  );
}