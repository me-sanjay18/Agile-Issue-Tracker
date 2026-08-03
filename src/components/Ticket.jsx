import React, { memo } from "react";

function Ticket({ ticket, onOpen, onDelete }) {
  return (
    <article
      className="ticket"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/ticket-id", ticket.id);
        e.dataTransfer.effectAllowed = "move";
      }}
      onClick={() => onOpen(ticket)}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(ticket)}
    >
      <div className="ticket-top">
        <span className={`priority ${ticket.priority.toLowerCase()}`}>{ticket.priority}</span>
        <button
          className="icon-btn"
          aria-label={`Delete ${ticket.title}`}
          onClick={(e) => { e.stopPropagation(); onDelete(ticket.id); }}
        >
          ×
        </button>
      </div>
      <h3>{ticket.title}</h3>
      <p>{ticket.description || "No description"}</p>
      <div className="ticket-bottom">
        <span className="issue-key">{ticket.id}</span>
        <span className="avatar" title={ticket.assignee}>{ticket.assignee.slice(0, 1).toUpperCase()}</span>
      </div>
    </article>
  );
}

export default memo(Ticket);
