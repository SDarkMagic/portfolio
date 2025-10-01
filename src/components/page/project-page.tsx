import { useCallback, useMemo, useState } from "react";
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

function initProjectData(projects: ProjectData[]): ProjectPanelProps[] {
    let projectProps: ProjectPanelProps[] = []
    projects.forEach((projectData: ProjectData) => {
        let project: ProjectPanelProps = {
            name: projectData.title,
            url: projectData.url,
            description: projectData.desc,
            tags: projectData.tags,
            subTitle: projectData.subTitle,
            videos: projectData.videos,
            onTagSelected: () => {}
        }
        projectProps.push(project)
    })
    return projectProps
}

function findTags(projects: ProjectData[]): string[] {
    let tags: string[] = []
    projects.forEach((project: ProjectData) => {
        if (project.tags.length < 1) {
            return
        } else {
            tags.push(...project.tags)
        }
    })
    return tags
}

function projectHasTags(projectTags: string[], selectedTags: string[]): boolean {
    if (selectedTags.length < 1) {
        return true // Always display projects if no tags are selected
    }
    const filteredTags = projectTags.filter((tag: string) => selectedTags.includes(tag))
    if (filteredTags.length === selectedTags.length) {
        return true
    }
    return false
}

export function ProjectPage({title, header, projectsData}: ProjectPageProps) {

    const [projects, setProjects] = useState<ProjectPanelProps[]>(initProjectData(projectsData))
    const [selectedTags, setSelectedTags] = useState<string[]>([])
    const allTags: string[] = useMemo(() => findTags(projectsData), [projectsData]) //Use this for top level tag filtering to populate list of available tags

    const updateSelectedProjects = useCallback(() => {
        let tempProjects: ProjectPanelProps[] = []
        projects.forEach((project: ProjectPanelProps) => {
            if (projectHasTags(project.tags, selectedTags)) {
                tempProjects.push(project)
            }
        })
        setProjects(tempProjects)
    }, [selectedTags, projects])

    const updateSelectedTags = useCallback((tag: string, action: "select" | "deselect") => {
        let tempTags: string[] = selectedTags
        if (action === "select") {
            tempTags.push(tag)
        } else if (action === "deselect") {
            let index: number = tempTags.indexOf(tag)
            if (index !== -1) {
                tempTags.splice(index, 1)
            }
        }
        setSelectedTags(tempTags)
        updateSelectedProjects()
        console.log(selectedTags)
    }, [selectedTags])

    return(
        <div className="project-page">
            { header ? <h1 className="header">{header}</h1> : null}
            {projects.map((project: ProjectPanelProps) => {
                return (projectHasTags(project.tags, selectedTags) ? <ProjectPanel name={project.name} subTitle={project.subTitle} description={project.description} videos={project.videos} url={project.url} tags={project.tags} key={project.name} onTagSelected={updateSelectedTags}/> : null)
            })}
        </div>
    )
}