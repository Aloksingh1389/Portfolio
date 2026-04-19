import React from 'react';
import Modal from './Modal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title = 'Confirm Delete', message = 'Are you sure? This cannot be undone.', loading }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title}>
    <p style={{ color: 'var(--text2)', marginBottom: 24 }}>{message}</p>
    <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
      <button className="btn btn-outline" onClick={onClose} disabled={loading}>Cancel</button>
      <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
        {loading ? 'Deleting…' : 'Delete'}
      </button>
    </div>
  </Modal>
);

export default ConfirmDialog;
