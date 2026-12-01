// src/components/admin/CashbackAnalytics.jsx
import { useState, useEffect, useCallback } from 'react';
import { 
  Card, 
  DataTable, 
  Stack, 
  TextStyle, 
  Spinner, 
  EmptyState, 
  Banner,
  Filters, 
  Button,
  ButtonGroup,
  Select
} from '@shopify/polaris';
import { cashbackService } from '../../services/cashback';
import { formatCurrency, formatDate } from '../../utils/formatters';

/**
 * Component for displaying cashback analytics
 */
export function CashbackAnalytics() {
  const [analytics, setAnalytics] = useState({
    summary: {
      totalIssued: 0,
      totalRedeemed: 0,
      totalPending: 0
    },
    transactions: []
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    dateRange: 'last30days'
  });
  
  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await cashbackService.getCashbackAnalytics(filters);
      setAnalytics(data);
    } catch (err) {
      console.error('Error fetching cashback analytics:', err);
      setError('Failed to load cashback analytics. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);
  
  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);
  
  const handleFilterChange = (value, id) => {
    setFilters(prev => ({ ...prev, [id]: value }));
  };
  
  const handleClearFilters = () => {
    setFilters({
      status: 'all',
      dateRange: 'last30days'
    });
  };
  
  const statusOptions = [
    { label: 'All Statuses', value: 'all' },
    { label: 'Issued', value: 'issued' },
    { label: 'Redeemed', value: 'redeemed' },
    { label: 'Pending', value: 'pending' }
  ];
  
  const dateRangeOptions = [
    { label: 'Last 30 Days', value: 'last30days' },
    { label: 'Last 90 Days', value: 'last90days' },
    { label: 'Year to Date', value: 'ytd' },
    { label: 'All Time', value: 'all' }
  ];
  
  // Construct table headers and rows
  const tableHeaders = [
    'Order',
    'Customer',
    'Date',
    'Amount',
    'Status'
  ];
  
  const tableRows = analytics.transactions.map(transaction => {
    return [
      `#${transaction.orderId}`,
      transaction.customerName,
      formatDate(transaction.date),
      formatCurrency(transaction.amount),
      <Badge status={getStatusBadge(transaction.status)}>{transaction.status}</Badge>
    ];
  });
  
  function getStatusBadge(status) {
    switch(status.toLowerCase()) {
      case 'redeemed': return 'success';
      case 'pending': return 'warning';
      case 'issued': return 'info';
      default: return 'default';
    }
  }
  
  // Render loading state
  if (loading && analytics.transactions.length === 0) {
    return (
      <Card sectioned>
        <Stack distribution="center">
          <Spinner accessibilityLabel="Loading cashback analytics" size="large" />
        </Stack>
      </Card>
    );
  }
  
  return (
    <Card>
      <Card.Header title="Cashback Analytics" />
      
      <Card.Section>
        <Stack distribution="fillEvenly">
          <Stack.Item>
            <TextStyle variation="strong">Total Issued</TextStyle>
            <p>{formatCurrency(analytics.summary.totalIssued)}</p>
          </Stack.Item>
          <Stack.Item>
            <TextStyle variation="strong">Total Redeemed</TextStyle>
            <p>{formatCurrency(analytics.summary.totalRedeemed)}</p>
          </Stack.Item>
          <Stack.Item>
            <TextStyle variation="strong">Pending Redemption</TextStyle>
            <p>{formatCurrency(analytics.summary.totalPending)}</p>
          </Stack.Item>
        </Stack>
      </Card.Section>
      
      <Card.Section>
        <Filters
          queryValue=""
          filters={[
            {
              key: 'status',
              label: 'Status',
              filter: (
                <Select
                  label="Status"
                  options={statusOptions}
                  value={filters.status}
                  onChange={(value) => handleFilterChange(value, 'status')}
                  labelHidden
                />
              )
            },
            {
              key: 'dateRange',
              label: 'Date Range',
              filter: (
                <Select
                  label="Date Range"
                  options={dateRangeOptions}
                  value={filters.dateRange}
                  onChange={(value) => handleFilterChange(value, 'dateRange')}
                  labelHidden
                />
              )
            }
          ]}
          onQueryChange={() => {}}
          onQueryClear={() => {}}
          onClearAll={handleClearFilters}
        />
      </Card.Section>
      
      <Card.Section>
        {error && (
          <Banner status="critical">
            <p>{error}</p>
          </Banner>
        )}
        
        {!loading && analytics.transactions.length === 0 ? (
          <EmptyState
            heading="No cashback transactions yet"
            image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
          >
            <p>Once customers start receiving cashback, transactions will appear here.</p>
          </EmptyState>
        ) : (
          <DataTable
            columnContentTypes={['text', 'text', 'text', 'text', 'text']}
            headings={tableHeaders}
            rows={tableRows}
            footerContent={`Showing ${tableRows.length} of ${analytics.transactions.length} transactions`}
          />
        )}
      </Card.Section>
      
      <Card.Section>
        <Stack distribution="center">
          <ButtonGroup>
            <Button onClick={fetchAnalytics} loading={loading}>Refresh Data</Button>
            <Button
              disabled={analytics.transactions.length === 0}
              onClick={() => {
                // Export functionality would go here
                alert('Export functionality would be implemented here');
              }}
            >
              Export Data
            </Button>
          </ButtonGroup>
        </Stack>
      </Card.Section>
    </Card>
  );
}