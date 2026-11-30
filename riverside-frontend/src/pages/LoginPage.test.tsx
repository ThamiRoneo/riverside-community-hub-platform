import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Role } from "../types";
import LoginPage from "./LoginPage";

const login = vi.fn();

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({ login }),
}));

function PathProbe() {
  const location = useLocation();
  return <span data-testid="path">{location.pathname}</span>;
}

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <LoginPage />
      <PathProbe />
    </MemoryRouter>,
  );
}

async function submitLogin() {
  fireEvent.change(screen.getByPlaceholderText("Email address"), {
    target: { value: "a@b.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Password"), {
    target: { value: "pw" },
  });
  fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
}

function signedInUser(role: Role) {
  return { id: "u-1", email: "a@b.com", fullName: "Aisha", role };
}

afterEach(() => vi.clearAllMocks());

describe("LoginPage role redirect", () => {
  it.each([
    ["member", "/member"],
    ["staff", "/staff"],
    ["admin", "/admin"],
  ] as const)("sends %s users to %s", async (role, expectedPath) => {
    login.mockResolvedValue(signedInUser(role));

    renderLogin();
    await submitLogin();

    await waitFor(() => {
      expect(screen.getByTestId("path")).toHaveTextContent(expectedPath);
    });
    expect(login).toHaveBeenCalledWith("a@b.com", "pw");
  });

  it("stays on the login page when sign-in fails", async () => {
    login.mockRejectedValue(new Error("Invalid credentials"));

    renderLogin();
    await submitLogin();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Invalid credentials",
    );
    expect(screen.getByTestId("path")).toHaveTextContent("/login");
  });
});
