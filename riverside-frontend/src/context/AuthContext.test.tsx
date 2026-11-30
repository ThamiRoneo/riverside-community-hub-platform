import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider, useAuth } from "./AuthContext";

/**
 * This file exists because the context had none, and the loop it was missing
 * could not be caught by testing the components that consume it: the consumers
 * mock the api module, so nothing was ever watching how many times the provider
 * asked for the profile.
 */

const apiGet = vi.fn();
const apiPost = vi.fn();
const loginResult = vi.fn();

vi.mock("../lib/api", () => ({
  apiGet: (...args: unknown[]) => apiGet(...args),
  apiPost: (...args: unknown[]) => apiPost(...args),
  reauthenticate: vi.fn(),
}));

const getSession = vi.fn();
const setSession = vi.fn();
const onAuthStateChange = vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } }));

vi.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: (...args: unknown[]) => getSession(...args),
      setSession: (...args: unknown[]) => setSession(...args),
      onAuthStateChange: (...args: unknown[]) => onAuthStateChange(...(args as [])),
    },
  },
}));

const profile = {
  id: "u-1",
  full_name: "Aisha Khan",
  contact_phone: "07123456789",
  role: "member" as const,
  membership_tier: "free",
  membership_expires_at: null,
  joined_at: "2026-09-23T11:20:06.159Z",
  created_at: "2026-09-23T11:20:06.159Z",
  expiring_soon: false,
};

/** Renders the context and reports what the consumer can see. */
function Probe() {
  const { user, login, isRestoring } = useAuth();
  return (
    <div>
      <span data-testid="restoring">
        {isRestoring ? "restoring" : "ready"}
      </span>
      <span data-testid="name">{user?.fullName ?? "none"}</span>
      <button
        type="button"
        onClick={() => void login("a@b.com", "pw").then(loginResult)}
      >
        sign in
      </button>
    </div>
  );
}

function renderContext() {
  return render(
    <AuthProvider>
      <Probe />
    </AuthProvider>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  getSession.mockResolvedValue({ data: { session: null } });
  apiGet.mockResolvedValue(profile);
  apiPost.mockResolvedValue({
    session: { access_token: "tok", refresh_token: "ref" },
    user: { id: "u-1", email: "aisha@riverside.example", role: "member" },
  });
  setSession.mockResolvedValue({ error: null });
});

afterEach(() => localStorage.clear());

describe("AuthContext profile refresh", () => {
  it("asks for the profile once after signing in, not once a second", async () => {
    renderContext();

    await act(async () => {
      screen.getByRole("button", { name: /sign in/i }).click();
    });

    expect(await screen.findByText("Aisha Khan")).toBeInTheDocument();

    // The regression: keying the effect on the user object while that effect set
    // a new object made this fire forever, roughly once per Supabase round trip.
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const profileCalls = apiGet.mock.calls.filter(
      (call) => call[0] === "/profile/me",
    );
    expect(profileCalls).toHaveLength(1);
  });

  it("returns the authenticated user so callers can route by role", async () => {
    apiPost.mockResolvedValue({
      session: { access_token: "tok", refresh_token: "ref" },
      user: {
        id: "u-1",
        email: "aisha@riverside.example",
        role: "staff",
        full_name: "Aisha Khan",
      },
    });

    renderContext();

    await act(async () => {
      screen.getByRole("button", { name: /sign in/i }).click();
    });

    expect(loginResult).toHaveBeenCalledWith(
      expect.objectContaining({ id: "u-1", role: "staff" }),
    );
  });

  it("ignores and removes a saved user when Supabase has no session", async () => {
    localStorage.setItem(
      "riverside-auth-user",
      JSON.stringify({ id: "u-1", email: "a@x.com", fullName: "Old Name", role: "member" }),
    );

    renderContext();

    // The old build showed "Old Name" synchronously. Now the UI stays signed
    // out until the Supabase session is confirmed, and the stale copy is gone.
    expect(screen.getByTestId("name")).toHaveTextContent("none");
    await waitFor(() => {
      expect(localStorage.getItem("riverside-auth-user")).toBeNull();
    });
    expect(getSession).toHaveBeenCalled();
  });

  it("does not show a saved user while the session is still pending", async () => {
    let resolveSession!: (value: unknown) => void;
    getSession.mockReturnValue(
      new Promise<unknown>((resolve) => {
        resolveSession = resolve;
      }),
    );
    localStorage.setItem(
      "riverside-auth-user",
      JSON.stringify({ id: "u-1", email: "a@x.com", fullName: "Old Name", role: "member" }),
    );
    apiGet.mockImplementation(async (path: string) =>
      path === "/auth/me"
        ? {
            user: {
              id: "u-1",
              email: "aisha@riverside.example",
              role: "member" as const,
            },
          }
        : profile,
    );

    renderContext();
    expect(screen.getByTestId("name")).toHaveTextContent("none");

    await act(async () => {
      resolveSession({
        data: {
          session: {
            access_token: "tok",
            user: {
              email: "aisha@riverside.example",
              user_metadata: { full_name: "Session Name" },
              created_at: "2026-09-23T11:20:06.159Z",
            },
          },
        },
      });
    });

    expect(await screen.findByText("Aisha Khan")).toBeInTheDocument();
  });

  it("does not crash on malformed saved user data", async () => {
    localStorage.setItem("riverside-auth-user", "{not json");

    renderContext();

    expect(screen.getByTestId("name")).toHaveTextContent("none");
    await waitFor(() => {
      expect(localStorage.getItem("riverside-auth-user")).toBeNull();
    });
  });

  it("clears the user when session restore fails", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    getSession.mockRejectedValue(new Error("session unavailable"));

    renderContext();

    await waitFor(() => {
      expect(errors).toHaveBeenCalledWith(
        "Failed to restore session",
        expect.any(Error),
      );
    });
    expect(screen.getByTestId("name")).toHaveTextContent("none");
    expect(screen.getByTestId("restoring")).toHaveTextContent("ready");
    errors.mockRestore();
  });

  it("reports restoring until the session check settles", async () => {
    let resolveSession!: (value: unknown) => void;
    getSession.mockReturnValue(
      new Promise<unknown>((resolve) => {
        resolveSession = resolve;
      }),
    );

    renderContext();

    expect(screen.getByTestId("restoring")).toHaveTextContent("restoring");

    await act(async () => {
      resolveSession({ data: { session: null } });
    });

    expect(screen.getByTestId("restoring")).toHaveTextContent("ready");
  });

  it("keeps the signed-in name and logs a failed profile fetch", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    apiGet.mockRejectedValue(new Error("network down"));

    renderContext();

    await act(async () => {
      screen.getByRole("button", { name: /sign in/i }).click();
    });

    // A failure must not clear the session or spin. The console.error is the
    // only signal that the name is stale, so it has to be there.
    await waitFor(() => {
      expect(errors).toHaveBeenCalledWith(
        "Failed to fetch profile",
        expect.any(Error),
      );
    });

    const profileCalls = apiGet.mock.calls.filter(
      (call) => call[0] === "/profile/me",
    );
    expect(profileCalls).toHaveLength(1);
    errors.mockRestore();
  });
});