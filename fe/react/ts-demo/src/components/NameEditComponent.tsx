import * as React from 'react';

interface Props {
    editingName: string;
    onNameUpdated: () => void;
    onEditingNameUpdated: (newEditingName: string) => void;
    disabled: boolean;
}
const NameEditingComponent:React.FC<Props> = (props) => {
    const {editingName, onNameUpdated, onEditingNameUpdated, disabled} = props;
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onEditingNameUpdated(e.target.value);
    }
    const onNameSubmit = () => {
        onNameUpdated();        
    }

    return (
        <>
          <label>Update name:</label>
          <input 
          value={editingName} 
          onChange={onChange}
          />
          <button 
          onClick={onNameSubmit}
          disabled={disabled}
          >Change</button>
        </>
    )
}

export default NameEditingComponent