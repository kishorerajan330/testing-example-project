import { render, screen, fireEvent } from "@testing-library/react";
import UserForm from "../components/UserForm";

test("calls onAdd with input value", () => {
  const mockAdd = jest.fn();
  render(<UserForm onAdd={mockAdd} />);

  fireEvent.change(screen.getByPlaceholderText("Enter name"), {
    target: { value: "Kishore" },
  });

  fireEvent.click(screen.getByText("Add"));

  expect(mockAdd).toHaveBeenCalledWith("Kishore");
});
