// src/components/common/Layout.jsx
import { useState, useCallback } from 'react';
import { AppProvider, Frame, Loading } from '@shopify/polaris';
import { Navigation } from './Navigation';
import enTranslations from '@shopify/polaris/locales/en.json';

/**
 * Layout component that wraps the entire application
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 * @param {boolean} props.isLoading - Whether the app is loading
 * @param {string} props.currentPath - Current active path
 */
export function Layout({ children, isLoading = false, currentPath = '/' }) {
  const [mobileNavigationActive, setMobileNavigationActive] = useState(false);
  
  const toggleMobileNavigationActive = useCallback(() => {
    setMobileNavigationActive((active) => !active);
  }, []);
  
  const navigationMarkup = (
    <Navigation 
      currentPath={currentPath} 
      onNavigationToggle={toggleMobileNavigationActive} 
    />
  );
  
  return (
    <AppProvider i18n={enTranslations}>
      <Frame
        topBar={
          <div style={{ height: '60px', display: 'flex', alignItems: 'center', paddingLeft: '1rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Cashback Promotions</h1>
          </div>
        }
        navigation={navigationMarkup}
        showMobileNavigation={mobileNavigationActive}
        onNavigationDismiss={toggleMobileNavigationActive}
      >
        {isLoading && <Loading />}
        {children}
      </Frame>
    </AppProvider>
  );
}