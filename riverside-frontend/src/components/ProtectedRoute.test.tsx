import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import ProtectedRoute from "./ProtectedRoute";

const useAuth = vi.fn();

vi.mock("../context/AuthContext", () => ({
  useAuth: () => useAuth(),
}));

function MemberRoute() {
  return (
    <MemoryRouter initialEntries={["/member"]}>
      <Routes>
        <Route element={<ProtectedRoute allowedRoles={["member"]} />}>
          <Route path="/member" element={<p>member area</p>} />
        </Route>
        <Route path="/staff" element={<p>staff home</p>} />
        <Route path="/admin" element={<p>admin home</p>} />
        <Route path="/login" element={<p>login page</p>} />
        <Route path="/" element={<p>public home</p>} />
      </Routes>
    </MemoryRouter>
  );
}

function renderMemberRoute() {
  return render(<MemberRoute />);
}

afterEach(() => vi.clearAllMocks());

describe("ProtectedRoute unauthorized redirect", () => {
  it("keeps a member in their own area", () => {
    useAuth.mockReturnValue({
      user: { id: "u-1", role: "member" },
      isAuthenticated: true,
      isRestoring: false,
    });

    renderMemberRoute();

    expect(screen.getByText("member area")).toBeInTheDocument();
  });

  it("sends a staff user to the staff dashboard instead of home", () => {
    useAuth.mockReturnValue({
      user: { id: "u-1", role: "staff" },
      isAuthenticated: true,
      isRestoring: false,
    });

    renderMemberRoute();

    expect(screen.getByText("staff home")).toBeInTheDocument();
  });

  it("sends an admin to the admin dashboard", () => {
    useAuth.mockReturnValue({
      user: { id: "u-1", role: "admin" },
      isAuthenticated: true,
      isRestoring: false,
    });

    renderMemberRoute();

    expect(screen.getByText("admin home")).toBeInTheDocument();
  });

  it("sends an anonymous visitor to login", () => {
    useAuth.mockReturnValue({
      user: null,
      isAuthenticated: false,
      isRestoring: false,
    });

    renderMemberRoute();

    expect(screen.getByText("login page")).toBeInTheDocument();
  });

  it("waits for session restore before redirecting a signed-in visitor", () => {
    // A hard reload of /member starts with no user while Supabase's session is
    // still being read. Redirecting here used to strand the visitor on /login
    // even after the session restored and the header showed them signed in.
    useAuth.mockReturnValue({
      user: null,
      isAuthenticated: false,
      isRestoring: true,
    });

    const { rerender } = render(<MemberRoute />);

    expect(screen.queryByText("login page")).not.toBeInTheDocument();
    expect(screen.queryByText("member area")).not.toBeInTheDocument();

    useAuth.mockReturnValue({
      user: { id: "u-1", role: "member" },
      isAuthenticated: true,
      isRestoring: false,
    });
    rerender(<MemberRoute />);

    expect(screen.getByText("member area")).toBeInTheDocument();
    expect(screen.queryByText("login page")).not.toBeInTheDocument();
  });
});
