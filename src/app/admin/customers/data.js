export const customers = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    status: "Active",
  },
  { id: "2", name: "Bob Smith", email: "bob@example.com", status: "Active" },
  {
    id: "3",
    name: "Carol Lee",
    email: "carol@example.com",
    status: "Inactive",
  },
];

export function getCustomer(id) {
  return customers.find((c) => c.id === id);
}
