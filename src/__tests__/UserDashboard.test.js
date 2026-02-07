import { render, screen, fireEvent } from "@testing-library/react";
import UserDashboard from "../pages/UserDashboard";

test("adds and deletes user", () => {
  render(<UserDashboard />);

  fireEvent.change(screen.getByPlaceholderText("Enter name"), {
    target: { value: "Kishore" },
  });

  fireEvent.click(screen.getByText("Add"));
  expect(screen.getByText("Kishore")).toBeInTheDocument();

  fireEvent.click(screen.getByText("Delete"));
  expect(screen.queryByText("Kishore")).not.toBeInTheDocument();
});
