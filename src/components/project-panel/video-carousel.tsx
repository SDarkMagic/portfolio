import { Carousel } from "react-bootstrap";
import ReactPlayer from 'react-player'
import "./video-carousel.scss"
import { useState } from "react";

export interface Video {
    url: string;
    title: string;
    id: number;
}

interface VideoCarouselProps {
    videos: Video[];
}

function VideoCarousel({videos}: VideoCarouselProps) {
    const [index, setIndex] = useState(0)
    let player
    if (videos.length > 1){
        player = <Carousel activeIndex={index} onSelect={(selectedIndex: number) => {setIndex(selectedIndex)}} interval={null}>
                {
                videos.map((video: Video) => {
                    return(
                        <Carousel.Item key={video.id}>
                            <ReactPlayer className="carousel-video" src={video.url} controls={true} playing={false} />
                            <Carousel.Caption className='video-caption'>
                                <h3>{video.title}</h3>
                            </Carousel.Caption>
                        </Carousel.Item>
                    )
                })}
            </Carousel>
    }
    else {
        player = <ReactPlayer className="carousel-video" src={videos[0].url} controls={true} playing={false} />
    }
    return(
        <div className="video-carousel-container">
            {player}
        </div>
    )
}

export default VideoCarousel