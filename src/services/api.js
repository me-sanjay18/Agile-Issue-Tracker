const STORAGE_KEY = "agile-issue-tracker-tickets-v1";

const seedTickets = [
  { id: "AIT-101", title: "Build authentication screen", description: "Create login UI and validation states.", status: "todo", priority: "High", assignee: "Aarav" },
  { id: "AIT-102", title: "Design Kanban columns", description: "Create responsive To Do, In Progress and Done columns.", status: "todo", priority: "Medium", assignee: "Meera" },
  { id: "AIT-103", title: "Connect ticket API", description: "Fetch initial tickets through React Query.", status: "progress", priority: "High", assignee: "Sanjay" },
  { id: "AIT-104", title: "Create reusable modal", description: "Modal should autofocus title and close with Escape.", status: "progress", priority: "Medium", assignee: "Kabir" },
  { id: "AIT-105", title: "Project setup", description: "Initialize Vite, Router and Query Client.", status: "done", priority: "Low", assignee: "Sanjay" },
  { id: "AIT-106", title: "Responsive navigation", description: "Polish header for mobile and desktop.", status: "done", priority: "Low", assignee: "Meera" },
];

const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms));

function read() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTickets));
    return seedTickets;
  }
  return JSON.parse(raw);
}

function write(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

export async function getTickets() {
  await wait(250);
  return read();
}

export async function createTicket(input) {
  await wait();
  const tickets = read();
  const max = tickets.reduce((m, t) => Math.max(m, Number(t.id.split("-")[1]) || 100), 100);
  const ticket = {
    id: `AIT-${max + 1}`,
    title: input.title.trim(),
    description: input.description.trim(),
    status: input.status || "todo",
    priority: input.priority || "Medium",
    assignee: input.assignee.trim() || "Unassigned",
  };
  write([ticket, ...tickets]);
  return ticket;
}

export async function updateTicket(id, patch) {
  await wait(450);
  // Demo failure hook: hold Shift while dropping a card to test rollback.
  if (patch.forceFail) throw new Error("Mock API failed. Optimistic update rolled back.");
  const tickets = read();
  const next = tickets.map((t) => t.id === id ? { ...t, ...patch, forceFail: undefined } : t);
  write(next);
  return next.find((t) => t.id === id);
}

export async function deleteTicket(id) {
  await wait(300);
  const tickets = read();
  write(tickets.filter((t) => t.id !== id));
  return id;
}
