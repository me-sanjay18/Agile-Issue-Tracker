import React, { useCallback, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Column from "../components/Column";
import TicketModal from "../components/TicketModal";
import CreateTicketPanel from "../components/CreateTicketPanel";
import { deleteTicket, updateTicket } from "../services/api";
import { ticketsQuery } from "../router/router";

const columns = [
  { title: "TO DO", status: "todo" },
  { title: "IN PROGRESS", status: "progress" },
  { title: "DONE", status: "done" },
];

export default function BoardPage() {
  const queryClient = useQueryClient();
  const { data: tickets = [], isLoading } = useQuery(ticketsQuery);
  const [selected, setSelected] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [search, setSearch] = useState("");

  const moveMutation = useMutation({
    mutationFn: ({ id, status, forceFail }) => updateTicket(id, { status, forceFail }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["tickets"] });
      const previous = queryClient.getQueryData(["tickets"]);
      queryClient.setQueryData(["tickets"], (old = []) =>
        old.map((t) => t.id === id ? { ...t, status } : t)
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(["tickets"], context?.previous ?? []);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["tickets"] }),
  });

  const editMutation = useMutation({
    mutationFn: ({ id, patch }) => updateTicket(id, patch),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      setSelected(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTicket,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tickets"] }),
  });

  const handleMove = useCallback((id, status, forceFail = false) => {
    const ticket = queryClient.getQueryData(["tickets"])?.find((t) => t.id === id);
    if (!ticket || ticket.status === status) return;
    moveMutation.mutate({ id, status, forceFail });
  }, [moveMutation, queryClient]);

  const handleDelete = useCallback((id) => {
    if (window.confirm("Delete this ticket?")) deleteMutation.mutate(id);
  }, [deleteMutation]);

  const handleOpen = useCallback((ticket) => setSelected(ticket), []);
  const handleClose = useCallback(() => setSelected(null), []);
  const handleSave = useCallback((id, patch) => editMutation.mutate({ id, patch }), [editMutation]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return tickets;
    return tickets.filter((t) =>
      `${t.id} ${t.title} ${t.description} ${t.assignee}`.toLowerCase().includes(q)
    );
  }, [tickets, search]);

  if (isLoading) return <div className="loading">Loading board…</div>;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-mark">A</div><div><strong>AgileFlow</strong><span>Issue Tracker</span></div></div>
        <div className="top-actions"><input className="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tickets..." /><button className="btn primary" onClick={() => setCreateOpen(true)}>+ Create ticket</button></div>
      </header>

      <main>
        <div className="hero">
          <div><span className="eyebrow">SOFTWARE PROJECT</span><h1>Development Board</h1><p>Plan, track and ship work with an interactive Kanban workflow.</p></div>
          <div className="stats"><div><b>{tickets.length}</b><span>Total</span></div><div><b>{tickets.filter(t => t.status === "progress").length}</b><span>Active</span></div><div><b>{tickets.filter(t => t.status === "done").length}</b><span>Done</span></div></div>
        </div>

        {moveMutation.isError && <div className="toast error-toast">{moveMutation.error.message}</div>}
        <div className="board">
          {columns.map((col) => (
            <Column
              key={col.status}
              {...col}
              tickets={filtered.filter((t) => t.status === col.status)}
              onMove={handleMove}
              onOpen={handleOpen}
              onDelete={handleDelete}
            />
          ))}
        </div>
        <p className="hint">Tip: drag tickets between columns. Hold <b>Shift</b> while dropping to simulate an API failure and test optimistic rollback.</p>
      </main>

      <CreateTicketPanel open={createOpen} onClose={() => setCreateOpen(false)} />
      {selected && <TicketModal ticket={selected} onClose={handleClose} onSave={handleSave} saving={editMutation.isPending} />}
    </div>
  );
}
