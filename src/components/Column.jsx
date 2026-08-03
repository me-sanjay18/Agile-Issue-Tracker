import React, { memo } from "react";
import Ticket from "./Ticket";

function Column({ title, status, tickets, onMove, onOpen, onDelete }) {
  return (
    <section
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text/ticket-id");
        if (id) onMove(id, status, e.shiftKey);
      }}
    >
      <div className="column-header">
        <div><span className={`status-dot ${status}`} />{title}</div>
        <span className="count">{tickets.length}</span>
      </div>
      <div className="ticket-list">
        {tickets.map((ticket) => (
          <Ticket key={ticket.id} ticket={ticket} onOpen={onOpen} onDelete={onDelete} />
        ))}
        {tickets.length === 0 && <div className="empty">Drop a ticket here</div>}
      </div>
    </section>
  );
}

export default memo(Column);
