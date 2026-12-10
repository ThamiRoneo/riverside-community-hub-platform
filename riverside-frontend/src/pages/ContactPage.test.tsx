import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import ContactPage from "./ContactPage";

function renderContactPage() {
  return render(
    <MemoryRouter>
      <ContactPage />
    </MemoryRouter>,
  );
}

describe("ContactPage", () => {
  it("offers verified contact channels without inventing other contact details", () => {
    renderContactPage();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Contact Riverside Community Hub",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Ways to connect" }),
    ).toBeInTheDocument();

    const whatsapp = screen.getByRole("link", { name: "WhatsApp" });
    expect(whatsapp).toHaveAttribute("href", "https://wa.me/+27110000000");
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");

    const twitter = screen.getByRole("link", { name: "Twitter" });
    expect(twitter).toHaveAttribute("href", "https://x.com/riversidecomh");
    expect(twitter).toHaveAttribute("target", "_blank");
    expect(twitter).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.queryByRole("link", { name: /email/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /phone/i })).not.toBeInTheDocument();
  });

  it("routes users to relevant pages", () => {
    renderContactPage();

    const relevantLinks = [
      ["Programmes", "/programmes"],
      ["Facilities", "/facilities"],
      ["Donate", "/donate"],
      ["Member Dashboard", "/member"],
      ["Staff Dashboard", "/staff"],
      ["About", "/about"],
    ] as const;

    for (const [name, href] of relevantLinks) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});