import React, { useState } from 'react';
import toast from 'react-hot-toast';
import useFetch from '../../hooks/useFetch';
import { certificatesAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import './AdminCRUD.css';

const EMPTY = { name:'', issuer:'', issueDate:'', credentialUrl:'', skills:'', order:0 };

const AdminCertificates = () => {
  const { data: certs, loading, refetch } = useFetch(certificatesAPI.getAll);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId]   = useState(null);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState(EMPTY);
  const [saving, setSaving]       = useState(false);
  const [deleting, setDeleting]   = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setImageFile(null); setModalOpen(true); };
  const openEdit = (c) => { setEditing(c); setForm({ ...c, skills:(c.skills||[]).join(', ') }); setImageFile(null); setModalOpen(true); };
  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.issuer || !form.issueDate) { toast.error('Name, issuer and date required'); return; }
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k,v]) => { if (k!=='skills') fd.append(k,v); });
    fd.append('skills', JSON.stringify(form.skills.split(',').map(s=>s.trim()).filter(Boolean)));
    if (imageFile) fd.append('image', imageFile);
    try {
      if (editing) { await certificatesAPI.update(editing._id, fd); toast.success('Updated!'); }
      else         { await certificatesAPI.create(fd); toast.success('Added!'); }
      setModalOpen(false); refetch();
    } catch { toast.error('Error saving'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try { await certificatesAPI.delete(deleteId); toast.success('Deleted'); setDeleteId(null); refetch(); }
    catch { toast.error('Error deleting'); } finally { setDeleting(false); }
  };

  return (
    <div className="admin-crud">
      <div className="admin-crud__header">
        <div><h1 className="admin-crud__title">Certificates</h1><p className="admin-crud__sub">Manage your certifications</p></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Certificate</button>
      </div>
      {loading ? <div className="loading-spinner"><div className="spinner"/></div> : (
        <div className="crud-list">
          {(certs||[]).map(c => (
            <div className="crud-list-item" key={c._id}>
              <div className="crud-list-item__info">
                <div className="crud-list-item__title">🏆 {c.name}</div>
                <div className="crud-list-item__sub">{c.issuer} · {c.issueDate}</div>
              </div>
              <div className="crud-list-item__actions">
                <button className="btn btn-outline btn--sm" onClick={() => openEdit(c)}>Edit</button>
                <button className="btn btn-danger btn--sm" onClick={() => setDeleteId(c._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing?'Edit Certificate':'Add Certificate'}>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Certificate Name *</label><input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="React Developer Certificate" /></div>
          <div className="form-row">
            <div className="form-group"><label>Issuer *</label><input className="form-input" name="issuer" value={form.issuer} onChange={handleChange} placeholder="Coursera" /></div>
            <div className="form-group"><label>Issue Date *</label><input className="form-input" name="issueDate" value={form.issueDate} onChange={handleChange} placeholder="Jan 2024" /></div>
          </div>
          <div className="form-group"><label>Credential URL</label><input className="form-input" name="credentialUrl" value={form.credentialUrl} onChange={handleChange} placeholder="https://..." /></div>
          <div className="form-group"><label>Skills (comma separated)</label><input className="form-input" name="skills" value={form.skills} onChange={handleChange} placeholder="React, JavaScript" /></div>
          <div className="form-group"><label>Certificate Image</label><input className="form-input" type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} /></div>
          <div style={{ display:'flex', gap:12 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex:1 }} disabled={saving}>{saving?'Saving…':editing?'Update':'Add Certificate'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
    </div>
  );
};

export default AdminCertificates;
