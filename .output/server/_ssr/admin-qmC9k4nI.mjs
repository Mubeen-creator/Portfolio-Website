import { g as useMatches } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
require_jsx_runtime();
function AdminBoundary() {
	useMatches({ select: (matches) => matches.some((m) => m.routeId === "/admin/login") });
	return null;
}
//#endregion
export { AdminBoundary as component };
