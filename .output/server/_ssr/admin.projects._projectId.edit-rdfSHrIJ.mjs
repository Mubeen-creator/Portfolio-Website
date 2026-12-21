import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Editor } from "./Projects-CqJhmX41.mjs";
import { t as Route } from "./admin.projects._projectId.edit-CENmifa4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.projects._projectId.edit-rdfSHrIJ.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = function EditProject() {
	const { projectId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, { id: projectId }, projectId);
};
//#endregion
export { SplitComponent as component };
