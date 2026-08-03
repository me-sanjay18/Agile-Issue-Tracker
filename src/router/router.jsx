import React from "react";
import { createBrowserRouter, redirect } from "react-router-dom";
import BoardPage from "../pages/BoardPage";
import { queryClient } from "../services/queryClient";
import { createTicket, getTickets } from "../services/api";

export const ticketsQuery = {
  queryKey: ["tickets"],
  queryFn: getTickets,
};

async function boardLoader() {
  await queryClient.ensureQueryData(ticketsQuery);
  return null;
}

async function createTicketAction({ request }) {
  const formData = await request.formData();
  const title = String(formData.get("title") || "").trim();
  if (!title) return { error: "Title is required." };

  await createTicket({
    title,
    description: String(formData.get("description") || ""),
    assignee: String(formData.get("assignee") || ""),
    priority: String(formData.get("priority") || "Medium"),
    status: String(formData.get("status") || "todo"),
  });

  await queryClient.invalidateQueries({ queryKey: ["tickets"] });
  return redirect("/");
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <BoardPage />,
    loader: boardLoader,
    action: createTicketAction,
  },
]);
