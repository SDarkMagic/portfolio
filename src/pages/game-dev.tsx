import { ProjectPage, ProjectPageProps } from "../components/page/project-page"
import { ProjectPanelProps } from "../components/project-panel/panel"
const projectData = require("../data/projects.json")
const gameDev = projectData.gameDev

export function GameDevPage() {
    return(
        <ProjectPage title="Game Dev" header="Game Dev" projectsData={gameDev} />
    )
}