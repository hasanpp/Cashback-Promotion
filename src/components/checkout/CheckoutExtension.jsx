// src/components/checkout/CheckoutExtension.jsx
import { render, BlockStack, Text, useExtensionApi } from '@shopify/checkout-ui-extensions-react';
import { CashbackOffer } from './CashbackOffer';

/**
 * Main checkout extension component
 * This acts as the entry point for the checkout UI extension
 */
function CheckoutExtension() {
  const { extensionPoint } = useExtensionApi();

  // Only show the cashback offer at these extension points
  const supportedExtensionPoints = [
    'Checkout::Dynamic::Render',
    'Checkout::CartLines::RenderAfter',
    'Checkout::ShippingMethodList::RenderAfter',
    'Checkout::PaymentMethod::RenderAfter'
  ];

  // If the extension point is not supported, don't render anything
  if (!supportedExtensionPoints.includes(extensionPoint)) {
    return null;
  }

  return (
    <BlockStack spacing="loose">
      <CashbackOffer />
    </BlockStack>
  );
}

// Render the extension
render('Checkout::Dynamic::Render', () => <CheckoutExtension />);