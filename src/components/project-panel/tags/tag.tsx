import './tag.scss'

interface tagProps {
    name: string;
    filterTags: Function;
}

function Tag({name, filterTags}: tagProps) {
    return(
        <button className='tag' onClick={() => filterTags}>{name}</button>
    )
}

export {Tag}