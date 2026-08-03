import React, { useEffect, useRef } from "react";

export default function TicketModal({ ticket, onClose, onSave, saving }) {
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSave(ticket.id, {
      title: String(data.get("title")).trim(),
      description: String(data.get("description")).trim(),
      assignee: String(data.get("assignee")).trim() || "Unassigned",
      priority: String(data.get("priority")),
      status: String(data.get("status")),
    });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="edit-title">
        <div className="modal-head">
          <div><span className="eyebrow">{ticket.id}</span><h2 id="edit-title">Edit ticket</h2></div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={submit} className="modal-form">
          <label>Title<input ref={titleRef} name="title" defaultValue={ticket.title} required /></label>
          <label>Description<textarea name="description" defaultValue={ticket.description} rows="4" /></label>
          <div className="form-grid">
            <label>Assignee<input name="assignee" defaultValue={ticket.assignee} /></label>
            <label>Priority<select name="priority" defaultValue={ticket.priority}><option>Low</option><option>Medium</option><option>High</option></select></label>
            <label>Status<select name="status" defaultValue={ticket.status}><option value="todo">To Do</option><option value="progress">In Progress</option><option value="done">Done</option></select></label>
          </div>
          <div className="modal-actions"><button type="button" className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button></div>
        </form>
      </div>
    </div>
  );
}
