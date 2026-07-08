import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  store,
  persistor,
} from '@/redux/store';
import { injectStore } from '@/lib/axios';

import { PrivateRoute, PublicRoute } from '@/routes/RouteGaurds';
import { LoginForm } from './components/LoginForm';
import { SignupForm } from './components/SignupForm';
import Dashboard from './components/dashboard/Dashboard';

injectStore(store);

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicRoute />}>
              <Route
                path='/login'
                element={
                  <div className='flex min-h-screen items-center justify-center p-4'>
                    <LoginForm className='w-full max-w-sm' />
                  </div>
                }
              />
              <Route
                path='/register'
                element={
                  <div className='flex min-h-screen items-center justify-center p-4'>
                    <SignupForm className='w-full max-w-sm' />
                  </div>
                }
              />
            </Route>
            {/* Private Routes */}
            <Route element={<PrivateRoute />}>
              <Route path='/' element={<Dashboard />} />
            </Route>
            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </Router>

        <ToastContainer position='top-left' autoClose={3000} theme='colored' />
      </PersistGate>
    </Provider>
  );
};

export default App;
