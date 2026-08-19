import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Playground from "./Playground";

describe("Playground Component", () => {
  it("renders the prompt input and submit button correctly", () => {
    render(<Playground />);
    
    expect(
      screen.getByLabelText(/Prompt \/ Component Requirements/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Generate/i })
    ).toBeInTheDocument();
  });
});