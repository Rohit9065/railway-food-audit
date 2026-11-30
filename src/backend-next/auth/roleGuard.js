// Role permission checker for public vs official inspector routes

export function verifyRoleAccess(role, resourcePath) {
  const publicRoutes = ["/", "/passenger/audit", "/passenger/track"];

  if (publicRoutes.some((route) => resourcePath.startsWith(route))) {
    return { authorized: true };
  }

  // Restrict admin routes to railway quality officers
  if (resourcePath.startsWith("/admin")) {
    if (role === "RAILWAY_OFFICER") {
      return { authorized: true };
    }
    return {
      authorized: false,
      reason: "Restricted: Railway Food Safety Officer credentials required.",
    };
  }

  return { authorized: true };
}
