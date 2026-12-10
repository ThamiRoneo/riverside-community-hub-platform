import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import Layout from "./Layout";
import { BrandMark } from "./BrandMark";

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({ user: null, logout: vi.fn() }),
}));

describe("BrandMark", () => {
  it("renders the decorative The Bend mark without duplicating the accessible brand name", () => {
    render(<BrandMark className="h-8 w-auto" />);

    const mark = screen.getByRole("presentation");
    expect(mark).toHaveAttribute("src", expect.stringContaining("a-bend-white.svg"));
    expect(mark).toHaveAttribute("alt", "");
  });

  it("renders the mark in both the navigation and footer", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>,
    );

    const marks = screen.getAllByRole("presentation");
    expect(marks).toHaveLength(2);
    expect(screen.getAllByText("Riverside Community Hub")).toHaveLength(2);
  });
});