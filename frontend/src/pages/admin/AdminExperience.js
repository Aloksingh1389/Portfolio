import React, { useState } from 'react';
import toast from 'react-hot-toast';
import useFetch from '../../hooks/useFetch';
import { experienceAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import './AdminCRUD.css';

const EMPTY = { title:'', company:'', location:'', type:'work', startDate:'', endDate:'Present', current:false, description:'', skills:'', order:0 };

const AdminExperience = () => {
  const { data: items, loading, refetch } = useFetch(experienceAPI.getAll);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId]   = useState(null);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState(EMPTY);
  const [saving, setSaving]       = useState(false);
  const [deleting, setDeleting]   = useState(false);

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setModalOpen(true); };
  const openEdit = (e) => { setEditing(e); setForm({ ...e, skills:(e.skills||[]).join(', ') }); setModalOpen(true); };
  const handleChange = (ev) => {
    const { name, value, type, checked } = ev.target;
    setForm(f => ({ ...f, [name]: type==='checkbox'?checked:value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.company || !form.description) { toast.error('Title, company and description required'); return; }
    setSaving(true);
    const payload = { ...form, skills: JSON.stringify(form.skills.split(',').map(s=>s.trim()).filter(Boolean)) };
    try {
      if (editing) { await experienceAPI.update(editing._id, payload); toast.success('Updated!'); }
      else         { await experienceAPI.create(payload); toast.success('Added!'); }
      setModalOpen(false); refetch();
    } catch { toast.error('Error saving'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try { await experienceAPI.delete(deleteId); toast.success('Deleted'); setDeleteId(null); refetch(); }
    catch { toast.error('Error deleting'); } finally { setDeleting(false); }
  };

  return (
    <div className="admin-crud">
      <div className="admin-crud__header">
        <div><h1 className="admin-crud__title">Experience</h1><p className="admin-crud__sub">Manage work &amp; education timeline</p></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Entry</button>
      </div>
      {loading ? <div className="loading-spinner"><div className="spinner"/></div> : (
        <div className="crud-list">
          {(items||[]).map(e => (
            <div className="crud-list-item" key={e._id}>
              <div className="crud-list-item__info">
                <div className="crud-list-item__title">{e.title}</div>
                <div className="crud-list-item__sub">{e.company} · {e.startDate} – {e.endDate} · <span className={`badge ${e.type==='work'?'badge-blue':'badge-green'}`}>{e.type}</span></div>
              </div>
              <div className="crud-list-item__actions">
                <button className="btn btn-outline btn--sm" onClick={() => openEdit(e)}>Edit</button>
                <button className="btn btn-danger btn--sm" onClick={() => setDeleteId(e._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing?'Edit Experience':'Add Experience'}>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group"><label>Title *</label><input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="Full-Stack Developer" /></div>
            <div className="form-group"><label>Company *</label><input className="form-input" name="company" value={form.company} onChange={handleChange} placeholder="Company Name" /></div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Type</label>
              <select className="form-input" name="type" value={form.type} onChange={handleChange}>
                <option value="work">Work</option>
                <option value="education">Education</option>
              </select>
            </div>
            <div className="form-group"><label>Location</label><input className="form-input" name="location" value={form.location} onChange={handleChange} placeholder="Remote" /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>Start Date</label><input className="form-input" name="startDate" value={form.startDate} onChange={handleChange} placeholder="Jan 2024" /></div>
            <div className="form-group"><label>End Date</label><input className="form-input" name="endDate" value={form.endDate} onChange={handleChange} placeholder="Present" disabled={form.current} /></div>
          </div>
          <div className="form-group" style={{ display:'flex', alignItems:'center', gap:8 }}>
            <input type="checkbox" id="current" name="current" checked={form.current} onChange={handleChange} />
            <label htmlFor="current" style={{ margin:0 }}>Currently working here</label>
          </div>
          <div className="form-group"><label>Description *</label><textarea className="form-input" name="description" value={form.description} onChange={handleChange} rows={4} /></div>
          <div className="form-group"><label>Skills (comma separated)</label><input className="form-input" name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js" /></div>
          <div style={{ display:'flex', gap:12 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex:1 }} disabled={saving}>{saving?'Saving…':editing?'Update':'Add Entry'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
    </div>
  );
};

export default AdminExperience;
