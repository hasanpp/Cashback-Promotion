// src/pages/Rules.jsx
import { useState, useCallback } from 'react';
import { 
  Page, 
  Layout,
  Modal,
  Frame,
  Toast, 
  ContextualSaveBar
} from '@shopify/polaris';
import { CashbackRuleList } from '../components/admin/CashbackRuleList';
import { CashbackRuleForm } from '../components/admin/CashbackRuleForm';
import { cashbackService } from '../services/cashback';

export default function Rules() {
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentRule, setCurrentRule] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [ruleToDelete, setRuleToDelete] = useState(null);
  const [toastActive, setToastActive] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastError, setToastError] = useState(false);
  
  const toggleToast = useCallback(() => setToastActive((active) => !active), []);

  const showToast = (message, isError = false) => {
    setToastMessage(message);
    setToastError(isError);
    setToastActive(true);
  };
  
  const handleCreateRule = () => {
    setIsCreating(true);
  };
  
  const handleEditRule = (rule) => {
    setCurrentRule(rule);
    setIsEditing(true);
  };
  
  const handleDeleteRule = (id) => {
    setRuleToDelete(id);
    setConfirmDelete(true);
  };
  
  const performDelete = async () => {
    try {
      await cashbackService.deleteCashbackRule(ruleToDelete);
      showToast('Cashback rule deleted successfully');
      setRuleToDelete(null);
      setConfirmDelete(false);
      setRefreshKey(prev => prev + 1);
    } catch (err) {
      console.error('Error deleting rule:', err);
      showToast('Failed to delete cashback rule', true);
    }
  };
  
  const handleFormSave = () => {
    setIsCreating(false);
    setIsEditing(false);
    setCurrentRule(null);
    showToast(isEditing ? 'Cashback rule updated successfully' : 'Cashback rule created successfully');
    setRefreshKey(prev => prev + 1);
  };
  
  const handleFormCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setCurrentRule(null);
  };
  
  const [refreshKey, setRefreshKey] = useState(0);
  
  const toastMarkup = toastActive ? (
    <Toast 
      content={toastMessage} 
      error={toastError}
      onDismiss={toggleToast} 
    />
  ) : null;
  
  const deleteConfirmationModal = (
    <Modal
      open={confirmDelete}
      onClose={() => setConfirmDelete(false)}
      title="Delete Cashback Rule"
      primaryAction={{
        content: 'Delete',
        destructive: true,
        onAction: performDelete,
      }}
      secondaryActions={[
        {
          content: 'Cancel',
          onAction: () => setConfirmDelete(false),
        },
      ]}
    >
      <Modal.Section>
        <p>Are you sure you want to delete this cashback rule? This action cannot be undone.</p>
      </Modal.Section>
    </Modal>
  );
  
  return (
    <Frame>
      {(isCreating || isEditing) && (
        <ContextualSaveBar
          message={isEditing ? "Editing cashback rule" : "Creating new cashback rule"}
          saveAction={{
            content: "Save",
            onAction: () => {},
          }}
          discardAction={{
            content: "Cancel",
            onAction: handleFormCancel,
          }}
        />
      )}
      
      <Page 
        title="Cashback Rules"
        subtitle="Create and manage rules for your cashback promotions"
        primaryAction={
          !isCreating && !isEditing
            ? { content: 'Create Rule', onAction: handleCreateRule }
            : undefined
        }
      >
        <Layout>
          <Layout.Section>
            {(isCreating || isEditing) ? (
              <CashbackRuleForm 
                initialRule={isEditing ? currentRule : null}
                onSave={handleFormSave}
                onCancel={handleFormCancel}
              />
            ) : (
              <CashbackRuleList 
                key={`rule-list-${refreshKey}`}
                onEdit={handleEditRule}
                onDelete={handleDeleteRule}
                onCreateNew={handleCreateRule}
              />
            )}
          </Layout.Section>
        </Layout>
        
        {toastMarkup}
        {deleteConfirmationModal}
      </Page>
    </Frame>
  );
}