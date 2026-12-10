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
});