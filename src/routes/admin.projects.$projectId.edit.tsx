import { createFileRoute } from "@tanstack/react-router";
import { Editor } from "@/components/admin/Projects";
export const Route = createFileRoute("/admin/projects/$projectId/edit")({
  component: function EditProject() {
    const { projectId } = Route.useParams();
    return <Editor key={projectId} id={projectId} />;
  },
});
