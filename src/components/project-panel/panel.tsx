import VideoCarousel from "./video-carousel";
import { Video } from "./video-carousel";
import { Tag } from "./tags/tag";
import "./panel.scss"


export interface ProjectPanelProps {
    name: string;
    url: string;
    description: string;
    tags: string[];
    videos: Video[];
    subTitle: {
        category: string;
        value: string;
        url: string;
    }
    onTagSelected: Function;
}


export function ProjectPanel({name, subTitle, url, description, tags, videos, onTagSelected}: ProjectPanelProps) {
    return(
        <div className="project-panel">
            <VideoCarousel videos={videos}></VideoCarousel>
            <div className="text-container">
                <a href={url} className="project-title">{name}</a>
                {
                    subTitle.category && subTitle.value ? (
                        <h2 className="subtitle">{subTitle.category}: <a href={subTitle.url} className="subtitle-link">"{subTitle.value}"</a></h2>
                    ) : (null)
                }
                <hr className="separator"></hr>
                <p className="project-description">{description}</p>
                <hr className="separator"></hr>
                {
                    tags.map((tag: string) => {
                        return(<Tag name={tag} filterTags={onTagSelected} />)
                    })
                }
            </div>
        </div>
    )
}
