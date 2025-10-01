import { useCallback, useState } from 'react';
import './tag.scss'

interface tagProps {
    name: string;
    selected?: boolean;
    filterTags: Function;
}

function Tag({name, filterTags, selected=false}: tagProps) {
    const [isSelected, setSelected] = useState<boolean>(selected)

    const toggleTagSelection = useCallback(() => {
        let action: string = "select"
        if (isSelected) {
            action = "deselect"
            setSelected(false)
        } else if (!isSelected) {
            action = "select"
            setSelected(true)
        }
        filterTags(name, action)
    }, [isSelected])

    return(
        <button className='tag' onClick={() => toggleTagSelection()}>{name}<a className='remove'>X</a></button>
    )
}

export {Tag}