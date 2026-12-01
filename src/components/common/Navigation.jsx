// src/components/common/Navigation.jsx
import { Navigation as PolarisNavigation } from '@shopify/polaris';
import { 
  HomeMajor, 
  SettingsMajor,
  DataVisualizationMajor,
  DiscountAutomaticMajor
} from '@shopify/polaris-icons';

/**
 * Navigation component for the app sidebar
 * @param {Object} props - Component props
 * @param {string} props.currentPath - Current active path
 * @param {Function} props.onNavigationToggle - Callback when navigation is toggled
 */
export function Navigation({ currentPath, onNavigationToggle }) {
  return (
    <PolarisNavigation location={currentPath} onNavigationToggle={onNavigationToggle}>
      <PolarisNavigation.Section
        items={[
          {
            url: '/',
            label: 'Dashboard',
            icon: HomeMajor,
            selected: currentPath === '/',
            exactMatch: true
          },
          {
            url: '/rules',
            label: 'Cashback Rules',
            icon: DiscountAutomaticMajor,
            selected: currentPath === '/rules',
            exactMatch: true
          },
          {
            url: '/analytics',
            label: 'Analytics',
            icon: DataVisualizationMajor,
            selected: currentPath === '/analytics',
            exactMatch: true
          }
        ]}
      />
      
      <PolarisNavigation.Section
        separator
        title="Settings"
        items={[
          {
            url: '/settings',
            label: 'General Settings',
            icon: SettingsMajor,
            selected: currentPath === '/settings',
            exactMatch: true
          }
        ]}
      />
    </PolarisNavigation>
  );
}