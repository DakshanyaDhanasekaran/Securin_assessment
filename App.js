import React from 'react';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import CssBaseline from '@mui/material/CssBaseline';

function App() {
  return (
    <>
      <CssBaseline />
      <Header />
      <Dashboard />
    </>
  );
}

export default App;
