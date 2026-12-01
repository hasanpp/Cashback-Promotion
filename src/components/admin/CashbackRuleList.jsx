/* eslint-disable no-unused-vars */
// src/components/admin/CashbackRuleList.jsx
import { useState, useEffect, useCallback } from 'react';
import { 
  Card, 
  ResourceList, 
  ResourceItem, 
  TextStyle, 
  Badge, 
  Stack, 
  Heading, 
  Button, 
  EmptyState, 
  ButtonGroup,
  SkeletonBodyText
} from '@shopify/polaris';
import { cashbackService } from '../../services/cashback';
import { formatPercentage, formatCurrency } from '../../utils/formatters';

/**
 * Component for displaying a list of cashback rules
 * @param {Object} props - Component props
 * @param {Function} props.onEdit - Callback when edit button is clicked
 * @param {Function} props.onDelete - Callback when delete button is clicked
 * @param {Function} props.onCreateNew - Callback when create new button is clicked
 */
export function CashbackRuleList({ onEdit, onDelete, onCreateNew }) {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchRules = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await cashbackService.getCashbackRules();
      setRules(data);
    } catch (err) {
      console.error('Error fetching cashback rules:', err);
      setError('Failed to load cashback rules. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => {
    fetchRules();
  }, [fetchRules]);
  
  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await cashbackService.toggleCashbackRule(id, !currentStatus);
      // Refresh the rules list
      fetchRules();
    } catch (err) {
      console.error('Error toggling cashback rule status:', err);
      setError('Failed to update rule status. Please try again.');
    }
  };
  
  // Render loading state
  if (loading) {
    return (
      <Card sectioned>
        <SkeletonBodyText lines={6} />
      </Card>
    );
  }
  
  // Render empty state
  if (!loading && rules.length === 0) {
    return (
      <Card sectioned>
        <EmptyState
          heading="No cashback rules yet"
          action={{
            content: 'Create Cashback Rule',
            onAction: onCreateNew
          }}
          image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
        >
          <p>Create your first cashback rule to start rewarding your customers.</p>
        </EmptyState>
      </Card>
    );
  }
  
  return (
    <Card>
      <Card.Header
        title="Cashback Rules"
        actions={[
          {
            content: 'Create Rule',
            onAction: onCreateNew
          }
        ]}
      />
      <ResourceList
        resourceName={{ singular: 'cashback rule', plural: 'cashback rules' }}
        items={rules}
        renderItem={(rule) => {
          const { id, name, percentage, threshold, thresholdType, isActive } = rule;
          
          return (
            <ResourceItem id={id}>
              <Stack>
                <Stack.Item fill>
                  <Heading>{name}</Heading>
                  <TextStyle variation="subdued">
                    {formatPercentage(percentage)} cashback when {thresholdType === 'amount' 
                      ? `order total exceeds ${formatCurrency(threshold)}`
                      : `order has ${threshold} or more items`}
                  </TextStyle>
                </Stack.Item>
                
                <Stack.Item>
                  <Badge status={isActive ? 'success' : 'warning'}>
                    {isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </Stack.Item>
                
                <Stack.Item>
                  <ButtonGroup>
                    <Button onClick={() => handleToggleStatus(id, isActive)}>
                      {isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button onClick={() => onEdit(rule)}>Edit</Button>
                    <Button destructive onClick={() => onDelete(id)}>Delete</Button>
                  </ButtonGroup>
                </Stack.Item>
              </Stack>
            </ResourceItem>
          );
        }}
      />
    </Card>
  );
}