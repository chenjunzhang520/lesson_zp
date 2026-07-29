import * as React from 'react';

interface Props {
    // 接口不是json,  以 ; 隔开
    inintialUserName: string;
    onNameUpdated: (newName: string) => void;
}

const NameEditComponent: React.FC<Props> = (props) => {
    // 表单事件 自己打理
    // 自有状态
    const [editingName, setEditingName] = React.useState(props.inintialUserName);

    const onChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setEditingName(e.target.value);
    }

    const onNameSubmit = () => {
        props.onNameUpdated(editingName);
    }

    return (
        <>
            <label>Update name:</label>
            <input value={editingName} onChange={onChange} />
            <button onClick={onNameSubmit}>Change</button>
        </>
    )
    
}

// interface Props {
//   username: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }

// const NameEditComponent: React.FC<Props> = (props) => {
//   return (
//     <div>
//       <label>Update name:</label>
//       <input type="text" value={props.username} onChange={props.onChange} />
//     </div>
//   )
// }
export default NameEditComponent;