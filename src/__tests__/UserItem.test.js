import { render, screen, fireEvent } from "@testing-library/react";
import UserItem from "../components/UserItem";

test("calls onDelete when delete clicked", () => {
  const mockDelete = jest.fn();

  render(<UserItem user={{ id: 1, name: "Ravi" }} onDelete={mockDelete} />);

  fireEvent.click(screen.getByText("Delete"));

  expect(mockDelete).toHaveBeenCalledWith(1);
});
