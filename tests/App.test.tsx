import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

describe("App", () => {
  it("should render App component", async () => {
    render(<App />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    const user = userEvent.setup();
    await user.click(button);
    await user.click(button);
    expect(button.textContent).toEqual("2");
  });
});
