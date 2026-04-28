import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import Navbar from './components/Navbar.jsx';
import { useAuthActions, useAuthUser, useIsCheckingAuth } from './store/useAuthStore.js';
import { useSubscribeToMessages } from './store/useChatStore.js';
import { Loader } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from './store/useThemeStore.js';


const App = () => {
  const authUser = useAuthUser();
  const isCheckingAuth = useIsCheckingAuth();
  const { checkAuth } = useAuthActions();
  const { theme } = useThemeStore();

  useSubscribeToMessages(authUser?._id);
  



  useEffect(() => { 
    checkAuth();
  }, [checkAuth]);


         
  if (isCheckingAuth &&!authUser)
    return (
      <div className='flex items-center justify-center h-screen'>
      <Loader className='size-15 animate-spin' />
      </div>
    );

  return (
    <div data-theme ={theme} >
      <Navbar />
      <Routes>
        <Route path='/' element={authUser ?  <HomePage /> :< Navigate to ="/login" />} />
        <Route path='/signup' element={!authUser ? <SignupPage /> :<Navigate to ="/" />} />
        <Route path='/login' element={!authUser ?<LoginPage /> : <Navigate to ="/" />} />
        <Route path='/settings' element={<SettingsPage /> } />
        <Route path='/profile' element={authUser ? <ProfilePage/> : <Navigate to ="/login" />} />
      </Routes>

      <Toaster />
    </div>
  )
}
export default App;







