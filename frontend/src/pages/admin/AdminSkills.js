import React, { useState } from 'react';
import toast from 'react-hot-toast';
import useFetch from '../../hooks/useFetch';
import { skillsAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import './AdminCRUD.css';

const EMPTY = { category:'Frontend', name:'', level:80, icon:'', order:0 };
const CATEGORIES = ['Frontend','Backend','Database','DevOps','Languages','Soft Skills'];

const AdminSkills = () => {
  const { data: grouped, loading, refetch } = useFetch(skillsAPI.getAll);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId]   = useState(null);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState(EMPTY);
  const [saving, setSaving]       = useState(false);
  const [deleting, setDeleting]   = useState(false);

  const allSkills = grouped ? Object.values(grouped).flat() : [];

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setModalOpen(true); };
  const openEdit = (s) => { setEditing(s); setForm(s); setModalOpen(true); };
  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.category) { toast.error('Name and category required'); return; }
    setSaving(true);
    try {
      if (editing) { await skillsAPI.update(editing._id, form); toast.success('Skill updated!'); }
      else         { await skillsAPI.create(form); toast.success('Skill added!'); }
      setModalOpen(false); refetch();
    } catch { toast.error('Error saving skill'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try { await skillsAPI.delete(deleteId); toast.success('Skill deleted'); setDeleteId(null); refetch(); }
    catch { toast.error('Error deleting'); } finally { setDeleting(false); }
  };

  return (
    <div className="admin-crud">
      <div className="admin-crud__header">
        <div><h1 className="admin-crud__title">Skills</h1><p className="admin-crud__sub">Manage your tech skills</p></div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Skill</button>
      </div>
      {loading ? <div className="loading-spinner"><div className="spinner"/></div> : (
        grouped && Object.entries(grouped).map(([cat, skills]) => (
          <div key={cat} style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize:'0.85rem', textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--text3)', marginBottom:14 }}>{cat}</h3>
            <div className="crud-list">
              {skills.map(s => (
                <div className="crud-list-item" key={s._id}>
                  <div className="crud-list-item__info">
                    <div className="crud-list-item__title">{s.icon} {s.name}</div>
                    <div className="crud-list-item__sub">Level: {s.level}%</div>
                  </div>
                  <div className="crud-list-item__actions">
                    <button className="btn btn-outline btn--sm" onClick={() => openEdit(s)}>Edit</button>
                    <button className="btn btn-danger btn--sm" onClick={() => setDeleteId(s._id)}>Del</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Skill' : 'Add Skill'}>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select className="form-input" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Name *</label><input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="React.js" /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>Level (1-100)</label><input className="form-input" type="number" name="level" min="1" max="100" value={form.level} onChange={handleChange} /></div>
            <div className="form-group"><label>Icon (emoji)</label><input className="form-input" name="icon" value={form.icon} onChange={handleChange} placeholder="⚛" /></div>
          </div>
          <div style={{ display:'flex', gap:12 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex:1 }} disabled={saving}>{saving?'Saving…':editing?'Update':'Add Skill'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
    </div>
  );
};

export default AdminSkills;
