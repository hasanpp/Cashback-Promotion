/* eslint-disable no-unused-vars */
// src/components/checkout/CashbackOffer.jsx
import { useEffect, useState } from 'react';
import { useExtensionApi, Banner, Heading, Text, BlockStack, Button } from '@shopify/checkout-ui-extensions-react';
import { cashbackService } from '../../services/cashback';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

/**
 * CashbackOffer component displays eligible cashback offers during checkout
 */
export function CashbackOffer() {
  const { shop, cost, i18n } = useExtensionApi();
  const [cashbackOffer, setCashbackOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Get the current order total
  const orderTotal = cost?.totalAmount?.amount || 0;
  
  useEffect(() => {
    const fetchCashbackOffer = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Calculate the cashback based on the order value
        const result = await cashbackService.calculateCashback(orderTotal);
        
        if (result.eligible && result.cashbackAmount > 0) {
          setCashbackOffer({
            percentage: result.percentage,
            amount: result.cashbackAmount,
            thresholdMet: result.thresholdMet,
            nextThreshold: result.nextThreshold,
            currency: cost?.totalAmount?.currencyCode || 'USD'
          });
        } else {
          setCashbackOffer(null);
        }
      } catch (err) {
        console.error('Failed to fetch cashback offer:', err);
        setError('Unable to calculate cashback. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchCashbackOffer();
  }, [orderTotal]);
  
  // If there's an error or no cashback offer is available, don't render anything
  if (error || (!loading && !cashbackOffer)) {
    return null;
  }
  
  // Loading state
  if (loading) {
    return (
      <BlockStack spacing="tight">
        <Text>Calculating cashback offer...</Text>
      </BlockStack>
    );
  }
  
  // Render cashback offer
  return (
    <BlockStack spacing="tight">
      <Banner title="Cashback Offer Available">
        <BlockStack spacing="tight">
          <Heading>Earn {formatPercentage(cashbackOffer.percentage)} Cashback!</Heading>
          <Text>
            You'll receive {formatCurrency(cashbackOffer.amount, cashbackOffer.currency)} as store credit
            on this purchase.
          </Text>
          {cashbackOffer.nextThreshold && (
            <Text appearance="subdued">
              Spend {formatCurrency(cashbackOffer.nextThreshold - orderTotal, cashbackOffer.currency)} more 
              to unlock a higher cashback tier!
            </Text>
          )}
          <Text size="small" appearance="subdued">
            Store credit will be issued after order completion.
          </Text>
        </BlockStack>
      </Banner>
    </BlockStack>
  );
}