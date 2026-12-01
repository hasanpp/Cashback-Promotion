// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { 
  Page, 
  Layout, 
  Card, 
  TextContainer, 
  Stack, 
  TextStyle, 
  SkeletonBodyText, 
  Banner, 
  SkeletonDisplayText 
} from '@shopify/polaris';
import { cashbackService } from '../services/cashback';
import { formatCurrency } from '../utils/formatters';

export default function Dashboard() {
  const [stats, setStats] = useState({
    activeCampaigns: 0,
    totalCashbackIssued: 0,
    cashbackRedemptionRate: 0,
    avgOrderValue: 0
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch analytics to gather dashboard statistics
        const analytics = await cashbackService.getCashbackAnalytics();
        
        // Fetch rules to get active campaigns count
        const rules = await cashbackService.getCashbackRules();
        
        setStats({
          activeCampaigns: rules.filter(rule => rule.isActive).length,
          totalCashbackIssued: analytics.summary.totalIssued,
          cashbackRedemptionRate: analytics.summary.totalIssued > 0 
            ? (analytics.summary.totalRedeemed / analytics.summary.totalIssued) * 100 
            : 0,
          avgOrderValue: analytics.transactions.length > 0
            ? analytics.transactions.reduce((sum, t) => sum + t.orderValue, 0) / analytics.transactions.length
            : 0
        });
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard information. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);
  
  return (
    <Page title="Dashboard">
      {error && (
        <Banner status="critical" title="Error loading dashboard">
          <p>{error}</p>
        </Banner>
      )}
      
      <Layout>
        <Layout.Section>
          <Card>
            <Card.Section>
              <TextContainer>
                <h2>Cashback Program Overview</h2>
                {loading ? (
                  <SkeletonBodyText lines={3} />
                ) : (
                  <p>
                    Your cashback program currently has {stats.activeCampaigns} active campaign(s).
                    Keep track of your cashback performance and customer engagement metrics below.
                  </p>
                )}
              </TextContainer>
            </Card.Section>
          </Card>
        </Layout.Section>
        
        <Layout.Section>
          <Card>
            <Card.Section>
              <Stack distribution="fillEvenly">
                <Stack.Item>
                  <TextStyle variation="strong">Active Campaigns</TextStyle>
                  {loading ? (
                    <SkeletonDisplayText size="large" />
                  ) : (
                    <p style={{ fontSize: '2rem' }}>{stats.activeCampaigns}</p>
                  )}
                </Stack.Item>
                
                <Stack.Item>
                  <TextStyle variation="strong">Total Cashback Issued</TextStyle>
                  {loading ? (
                    <SkeletonDisplayText size="large" />
                  ) : (
                    <p style={{ fontSize: '2rem' }}>{formatCurrency(stats.totalCashbackIssued)}</p>
                  )}
                </Stack.Item>
                
                <Stack.Item>
                  <TextStyle variation="strong">Redemption Rate</TextStyle>
                  {loading ? (
                    <SkeletonDisplayText size="large" />
                  ) : (
                    <p style={{ fontSize: '2rem' }}>{stats.cashbackRedemptionRate.toFixed(1)}%</p>
                  )}
                </Stack.Item>
                
                <Stack.Item>
                  <TextStyle variation="strong">Avg Order Value</TextStyle>
                  {loading ? (
                    <SkeletonDisplayText size="large" />
                  ) : (
                    <p style={{ fontSize: '2rem' }}>{formatCurrency(stats.avgOrderValue)}</p>
                  )}
                </Stack.Item>
              </Stack>
            </Card.Section>
          </Card>
        </Layout.Section>
        
        <Layout.Section>
          <Card title="Quick Actions">
            <Card.Section>
              <Stack distribution="fillEvenly">
                <Stack.Item>
                  <a href="/rules" style={{ textDecoration: 'none' }}>
                    <Card sectioned>
                      <TextContainer>
                        <h3>Manage Rules</h3>
                        <p>Create or update your cashback rules</p>
                      </TextContainer>
                    </Card>
                  </a>
                </Stack.Item>
                
                <Stack.Item>
                  <a href="/analytics" style={{ textDecoration: 'none' }}>
                    <Card sectioned>
                      <TextContainer>
                        <h3>View Analytics</h3>
                        <p>See detailed cashback performance metrics</p>
                      </TextContainer>
                    </Card>
                  </a>
                </Stack.Item>
                
                <Stack.Item>
                  <a href="https://shopify.dev/docs/api/checkout-ui-extensions" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                    <Card sectioned>
                      <TextContainer>
                        <h3>Documentation</h3>
                        <p>Learn more about checkout extensions</p>
                      </TextContainer>
                    </Card>
                  </a>
                </Stack.Item>
              </Stack>
            </Card.Section>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}