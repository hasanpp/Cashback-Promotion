// src/pages/Analytics.jsx
import { useState } from 'react';
import { Page, Layout, Card, Tabs } from '@shopify/polaris';
import { CashbackAnalytics } from '../components/admin/CashbackAnalytics';

export default function Analytics() {
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = [
    {
      id: 'all-analytics',
      content: 'Overview',
      accessibilityLabel: 'All cashback analytics',
      panelID: 'all-analytics-panel',
    },
    {
      id: 'transaction-history',
      content: 'Transaction History',
      accessibilityLabel: 'Cashback transaction history',
      panelID: 'transaction-history-panel',
    },
    {
      id: 'reports',
      content: 'Reports',
      accessibilityLabel: 'Cashback reports',
      panelID: 'reports-panel',
    },
  ];

  return (
    <Page
      title="Cashback Analytics"
      subtitle="Monitor your cashback program performance"
    >
      <Layout>
        <Layout.Section>
          <Card>
            <Tabs
              tabs={tabs}
              selected={selectedTab}
              onSelect={(selectedTabIndex) => setSelectedTab(selectedTabIndex)}
            />
            
            <Card.Section>
              {selectedTab === 0 && <CashbackAnalytics />}
              
              {selectedTab === 1 && (
                <Card.Section title="Transaction History">
                  <p>This feature will show a detailed history of all cashback transactions.</p>
                  {/* Transaction history components would be rendered here */}
                </Card.Section>
              )}
              
              {selectedTab === 2 && (
                <Card.Section title="Reports">
                  <p>This feature will allow you to generate custom reports for your cashback program.</p>
                  {/* Reports components would be rendered here */}
                </Card.Section>
              )}
            </Card.Section>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}