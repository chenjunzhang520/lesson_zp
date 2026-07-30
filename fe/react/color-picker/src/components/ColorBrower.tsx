import * as React from 'react';
import type { 
    Color 
} from '../model/color';

interface Props {
    color: Color;
}
const ColorBrower = (props: Props) => {
    const divStyle: React.CSSProperties = {
        width: "11rem",
        height: "7rem",
        backgroundColor: `rgb(${props.color.red}, ${props.color.green}, ${props.color.blue})`,  
    }   
    return (
        <div style={divStyle} />
    )
}

export default ColorBrower;
