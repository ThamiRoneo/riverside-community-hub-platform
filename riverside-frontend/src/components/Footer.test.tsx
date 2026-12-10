import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DefaultFooter } from "./Footer";

const quickLinkLabels = [
  "Home",
  "Programmes",
  "Facilities",
  "Donate",
  "Member Dashboard",
  "Staff Dashboard",
  "About",
  "Contact",
];

describe("Footer quick links", () => {
  it("renders every quick link as a separate, spaced list item", () => {
    render(<DefaultFooter />);

    const nav = screen.getByRole("navigation", { name: "Quick links" });
    const list = within(nav).getByRole("list");
    const items = within(list).getAllByRole("listitem");
    const links = within(nav).getAllByRole("link");

    expect(items).toHaveLength(quickLinkLabels.length);
    expect(links.map((link) => link.textContent)).toEqual(quickLinkLabels);

    expect(list).toHaveClass("flex-col", "gap-2");

    for (const link of links) {
      expect(link.parentElement?.tagName).toBe("LI");
      expect(link).toHaveClass("block", "no-underline", "py-1");
      expect(link).not.toHaveClass("small");
    }
  });

  it("places quick links in their own column between the hub and Programmes", () => {
    render(<DefaultFooter />);

    const hub = screen.getByText("Riverside Community Hub");
    const hubBrandBlock = hub.parentElement;
    const quickLinksHeading = screen.getByRole("heading", {
      name: "Quick links",
    });
    const programmesHeading = screen.getByRole("heading", {
      name: "Programmes",
    });

    const hubColumn = hubBrandBlock?.parentElement;
    const quickLinksColumn = quickLinksHeading.parentElement;
    const programmesColumn = programmesHeading.parentElement;

    expect(quickLinksColumn).not.toBe(hubColumn);
    expect(quickLinksColumn).not.toBe(programmesColumn);
    expect(hubColumn?.nextElementSibling).toBe(quickLinksColumn);
    expect(quickLinksColumn?.nextElementSibling).toBe(programmesColumn);
    expect(quickLinksHeading.nextElementSibling).toBe(
      screen.getByRole("navigation", { name: "Quick links" }),
    );
    expect(quickLinksColumn?.parentElement).toHaveClass("xl:grid-cols-5");
  });

  it("routes About and Contact to their own pages", () => {
    render(<DefaultFooter />);

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
