import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import App from "./App";

vi.mock("./context/AuthContext", () => ({
  AuthProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
  useAuth: () => ({ user: null, logout: vi.fn() }),
}));

function renderRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe("About and Contact routes", () => {
  it("renders AboutPage at /about", () => {
    renderRoute("/about");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "A hub for learning, connection, and care.",
      }),
    ).toBeInTheDocument();
  });

  it("renders ContactPage at /contact", () => {
    renderRoute("/contact");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Contact Riverside Community Hub",
      }),
    ).toBeInTheDocument();
  });
});