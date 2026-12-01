/* eslint-disable no-unused-vars */
// src/components/admin/CashbackRuleForm.jsx
import { useState, useEffect } from 'react';
import { 
  Card, 
  FormLayout, 
  TextField, 
  Button, 
  Form, 
  Stack, 
  Layout, 
  PageActions, 
  Banner, 
  Select,
  Checkbox
} from '@shopify/polaris';
import { cashbackService } from '../../services/cashback';
import { normalizeCashbackPercentage, normalizeCashbackThreshold } from '../../utils/formatters';

/**
 * Form component for creating or editing cashback rules
 * @param {Object} props - Component props
 * @param {Object} props.initialRule - Initial rule data for editing (null for new rule)
 * @param {Function} props.onSave - Callback function after successful save
 * @param {Function} props.onCancel - Callback function when cancelling
 */
export function CashbackRuleForm({ initialRule = null, onSave, onCancel }) {
  const isEditing = !!initialRule;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [rule, setRule] = useState({
    name: '',
    description: '',
    percentageType: 'fixed',
    percentage: '',
    thresholdType: 'amount',
    threshold: '',
    isActive: true,
    ...initialRule
  });
  
  const handleChange = (field) => (value) => {
    setRule(prev => ({ ...prev, [field]: value }));
  };
  
  const validateForm = () => {
    const errors = {};
    
    if (!rule.name.trim()) {
      errors.name = 'Rule name is required';
    }
    
    if (!rule.percentage || isNaN(parseFloat(rule.percentage))) {
      errors.percentage = 'Valid percentage is required';
    }
    
    if (!rule.threshold || isNaN(parseFloat(rule.threshold))) {
      errors.threshold = 'Valid threshold is required';
    }
    
    return Object.keys(errors).length === 0 ? null : errors;
  };
  
  const handleSubmit = async () => {
    const formErrors = validateForm();
    if (formErrors) {
      setError('Please fix the form errors before submitting');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      // Format the rule data before saving
      const formattedRule = {
        ...rule,
        percentage: normalizeCashbackPercentage(rule.percentage),
        threshold: normalizeCashbackThreshold(rule.threshold)
      };
      
      let result;
      if (isEditing) {
        result = await cashbackService.updateCashbackRule(initialRule.id, formattedRule);
      } else {
        result = await cashbackService.createCashbackRule(formattedRule);
      }
      
      onSave(result);
    } catch (err) {
      console.error('Error saving cashback rule:', err);
      setError('Failed to save cashback rule. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Form onSubmit={handleSubmit}>
      <Layout>
        <Layout.Section>
          {error && (
            <Banner status="critical">
              <p>{error}</p>
            </Banner>
          )}
          
          <Card>
            <Card.Section title="Rule Details">
              <FormLayout>
                <TextField
                  label="Rule Name"
                  value={rule.name}
                  onChange={handleChange('name')}
                  autoComplete="off"
                  required
                  helpText="Give this rule a descriptive name (e.g., 'Summer Sale Cashback')"
                />
                
                <TextField
                  label="Description"
                  value={rule.description}
                  onChange={handleChange('description')}
                  multiline={3}
                  autoComplete="off"
                  helpText="Optional details about this cashback rule"
                />
              </FormLayout>
            </Card.Section>
            
            <Card.Section title="Cashback Configuration">
              <FormLayout>
                <Select
                  label="Percentage Type"
                  options={[
                    { label: 'Fixed Percentage', value: 'fixed' },
                    { label: 'Tiered Percentage', value: 'tiered' }
                  ]}
                  value={rule.percentageType}
                  onChange={handleChange('percentageType')}
                  helpText="Fixed applies the same percentage for all qualifying orders"
                />
                
                <TextField
                  label="Cashback Percentage"
                  value={rule.percentage}
                  onChange={handleChange('percentage')}
                  type="number"
                  suffix="%"
                  autoComplete="off"
                  required
                  helpText="The percentage of the order value to give as cashback"
                />
                
                <Select
                  label="Threshold Type"
                  options={[
                    { label: 'Order Amount', value: 'amount' },
                    { label: 'Item Quantity', value: 'quantity' }
                  ]}
                  value={rule.thresholdType}
                  onChange={handleChange('thresholdType')}
                  helpText="Whether the threshold is based on amount or quantity"
                />
                
                <TextField
                  label="Threshold Value"
                  value={rule.threshold}
                  onChange={handleChange('threshold')}
                  type="number"
                  prefix={rule.thresholdType === 'amount' ? '$' : ''}
                  autoComplete="off"
                  required
                  helpText={`Minimum ${rule.thresholdType === 'amount' ? 'order value' : 'item quantity'} to qualify for cashback`}
                />
                
                <Checkbox
                  label="Rule is active"
                  checked={rule.isActive}
                  onChange={handleChange('isActive')}
                  helpText="Inactive rules won't be applied during checkout"
                />
              </FormLayout>
            </Card.Section>
          </Card>
        </Layout.Section>
        
        <Layout.Section>
          <PageActions
            primaryAction={{
              content: isEditing ? 'Save Changes' : 'Create Rule',
              onAction: handleSubmit,
              loading: loading,
              disabled: loading
            }}
            secondaryActions={[
              {
                content: 'Cancel',
                onAction: onCancel,
                disabled: loading
              }
            ]}
          />
        </Layout.Section>
      </Layout>
    </Form>
  );
}