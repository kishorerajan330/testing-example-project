import { render, screen } from "@testing-library/react";
import UserList from "../components/UserList";

test("shows empty message when no users", () => {
  render(<UserList users={[]} onDelete={() => {}} />);
  expect(screen.getByText("No users found")).toBeInTheDocument();
});

test("renders users when list is not empty", () => {
  render(<UserList users={[{ id: 1, name: "Anand" }]} onDelete={() => {}} />);

  expect(screen.getByText("Anand")).toBeInTheDocument();
});
