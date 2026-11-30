import type { Role } from "../types";

/** The page each role should land on after sign-in or an unauthorized route. */
export function homePathForRole(role: Role): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "staff":
      return "/staff";
    default:
      return "/member";
  }
}
