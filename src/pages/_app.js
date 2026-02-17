import React, { useState, useEffect } from 'react';
import ThemeContextProvider from '../contexts/theme-context';
import '../styles/globals.css';
import Loader from '../components/loader/loader';

const App = ({ Component, pageProps }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Loader for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeContextProvider>
      {loading ? <Loader /> : <Component {...pageProps} />}
    </ThemeContextProvider>
  );
};

export default App;