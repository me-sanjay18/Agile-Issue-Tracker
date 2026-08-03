import React from "react";
import { Form, useActionData, useNavigation } from "react-router-dom";

export default function CreateTicketPanel({ open, onClose }) {
  const actionData = useActionData();
  const navigation = useNavigation();
  if (!open) return null;
  const submitting = navigation.state === "submitting";

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-head">
          <div><span className="eyebrow">NEW ISSUE</span><h2>Create ticket</h2></div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <Form method="post" className="modal-form" onSubmit={() => setTimeout(onClose, 0)}>
          <label>Title<input name="title" placeholder="What needs to be done?" required autoFocus /></label>
          <label>Description<textarea name="description" rows="4" placeholder="Add useful context..." /></label>
          <div className="form-grid">
            <label>Assignee<input name="assignee" placeholder="Team member" /></label>
            <label>Priority<select name="priority" defaultValue="Medium"><option>Low</option><option>Medium</option><option>High</option></select></label>
            <label>Status<select name="status" defaultValue="todo"><option value="todo">To Do</option><option value="progress">In Progress</option><option value="done">Done</option></select></label>
          </div>
          {actionData?.error && <p className="error">{actionData.error}</p>}
          <div className="modal-actions"><button type="button" className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary" disabled={submitting}>{submitting ? "Creating..." : "Create ticket"}</button></div>
        </Form>
      </div>
    </div>
  );
}
