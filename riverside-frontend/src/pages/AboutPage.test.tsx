import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import AboutPage from "./AboutPage";

function renderAboutPage() {
  return render(
    <MemoryRouter>
      <AboutPage />
    </MemoryRouter>,
  );
}

describe("AboutPage", () => {
  it("explains Riverside Community Hub and its verified offerings", () => {
    renderAboutPage();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "A hub for learning, connection, and care.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/connects members, volunteers, and staff/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "What we offer" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Community programmes")).toBeInTheDocument();
    expect(screen.getByText("Shared facilities")).toBeInTheDocument();
    expect(screen.getByText("Community support")).toBeInTheDocument();
    expect(screen.getByText("Membership")).toBeInTheDocument();
  });

  it("links to relevant community pages", () => {
    renderAboutPage();

    expect(screen.getByRole("link", { name: "Programmes" })).toHaveAttribute(
      "href",
      "/programmes",
    );
    expect(screen.getByRole("link", { name: "Facilities" })).toHaveAttribute(
      "href",
      "/facilities",
    );
    expect(screen.getByRole("link", { name: "Donate" })).toHaveAttribute(
      "href",
      "/donate",
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});