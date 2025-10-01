import { JSX, useState } from "react";
import { ProjectPanelProps, ProjectPanel } from "../project-panel/panel";
import { Video } from "../project-panel/video-carousel";
import "./project-page.scss"


export interface ProjectPageProps {
    title?: string;
    header: string;
    projectsData: ProjectData[];
}

interface ProjectData {
    title: string;
    desc: string;
    url: string;
    tags: string[];
    subTitle: {
        category: string;
        value: string;
        url: string;
    };
    videos: Video[]
}


export function ProjectPage({title, header, projectsData}: ProjectPageProps) {

    const [projects, setProjects] = useState<JSX.Element[]>([])

    projectsData.forEach((projectData: ProjectData) => {
        let project = <ProjectPanel name={projectData.title} subTitle={projectData.subTitle} description={projectData.desc} videos={projectData.videos} url={projectData.url} tags={projectData.tags} key={projectData.title} />
        setProjects([...projects, project])
    })
    return(
        <div className="project-page">
            { header ? <h1 className="header">{header}</h1> : null}
            {...projects}
        </div>
    )
}