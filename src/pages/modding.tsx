import { ProjectPage, ProjectPageProps } from "../components/page/project-page"
import { ProjectPanelProps } from "../components/project-panel/panel"
const projectData = require("../data/projects.json")
const modding = projectData.modding

export function ModdingPage() {
    return(
        <ProjectPage title="Modding" header="Modding" projectsData={modding} />
    )
}