import React, { useState } from 'react';
import toast from 'react-hot-toast';
import useFetch from '../../hooks/useFetch';
import { projectsAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import './AdminCRUD.css';

const EMPTY = { title:'', description:'', longDesc:'', techStack:'', liveUrl:'', githubUrl:'', status:'live', featured:false, order:0 };

const AdminProjects = () => {
  const { data: projects, loading, refetch } = useFetch(projectsAPI.getAll);
  const [modalOpen, setModalOpen]   = useState(false);
  const [deleteId, setDeleteId]     = useState(null);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState(EMPTY);
  const [saving, setSaving]         = useState(false);
  const [deleting, setDeleting]     = useState(false);
  const [imageFile, setImageFile]   = useState(null);

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setImageFile(null); setModalOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({ ...p, techStack: (p.techStack||[]).join(', ') });
    setImageFile(null);
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) { toast.error('Title and description are required'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== 'techStack') fd.append(k, v); });
      fd.append('techStack', JSON.stringify(form.techStack.split(',').map(s => s.trim()).filter(Boolean)));
      if (imageFile) fd.append('image', imageFile);

      if (editing) {
        await projectsAPI.update(editing._id, fd);
        toast.success('Project updated!');
      } else {
        await projectsAPI.create(fd);
        toast.success('Project added!');
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await projectsAPI.delete(deleteId);
      toast.success('Project deleted');
      setDeleteId(null);
      refetch();
    } catch { toast.error('Error deleting project'); }
    finally { setDeleting(false); }
  };

  return (
    <div className="admin-crud">
      <div className="admin-crud__header">
        <div>
          <h1 className="admin-crud__title">Projects</h1>
          <p className="admin-crud__sub">Manage your portfolio projects</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Project</button>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : (
        <div className="crud-grid">
          {(projects||[]).map(p => (
            <div className="crud-card card" key={p._id}>
              <div className="crud-card__header">
                <span className={`badge ${p.status==='live'?'badge-green':'badge-amber'}`}>{p.status}</span>
                {p.featured && <span className="badge badge-blue">Featured</span>}
              </div>
              <h3 className="crud-card__title">{p.title}</h3>
              <p className="crud-card__desc">{p.description}</p>
              <div className="crud-card__tags">
                {(p.techStack||[]).map(t => <span className="skills__tag" key={t}>{t}</span>)}
              </div>
              <div className="crud-card__actions">
                <button className="btn btn-outline btn--sm" onClick={() => openEdit(p)}>Edit</button>
                <button className="btn btn-danger btn--sm" onClick={() => setDeleteId(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Project' : 'Add Project'}>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Title *</label><input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="Project name" /></div>
          <div className="form-group"><label>Short Description *</label><textarea className="form-input" name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description" /></div>
          <div className="form-group"><label>Tech Stack (comma separated)</label><input className="form-input" name="techStack" value={form.techStack} onChange={handleChange} placeholder="React, Node.js, MongoDB" /></div>
          <div className="form-row">
            <div className="form-group"><label>GitHub URL</label><input className="form-input" name="githubUrl" value={form.githubUrl} onChange={handleChange} placeholder="https://github.com/..." /></div>
            <div className="form-group"><label>Live URL</label><input className="form-input" name="liveUrl" value={form.liveUrl} onChange={handleChange} placeholder="https://..." /></div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Status</label>
              <select className="form-input" name="status" value={form.status} onChange={handleChange}>
                <option value="live">Live</option>
                <option value="in-progress">In Progress</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="form-group"><label>Order</label><input className="form-input" type="number" name="order" value={form.order} onChange={handleChange} /></div>
          </div>
          <div className="form-group">
            <label>Project Image</label>
            <input className="form-input" type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} />
          </div>
          <div className="form-group" style={{ display:'flex', alignItems:'center', gap:8 }}>
            <input type="checkbox" id="featured" name="featured" checked={form.featured} onChange={handleChange} />
            <label htmlFor="featured" style={{ margin:0, cursor:'pointer' }}>Featured project</label>
          </div>
          <div style={{ display:'flex', gap:12, marginTop:8 }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex:1 }} disabled={saving}>
              {saving ? 'Saving…' : editing ? 'Update Project' : 'Add Project'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} message="Delete this project permanently?" />
    </div>
  );
};

export default AdminProjects;
