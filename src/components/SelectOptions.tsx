
import React from 'react';
import { useStore } from '../Store/Store';
import { ESelectionType } from '../Store/store.interface';

const SelectOptions = () => {
    const { state, dispatch } = useStore();

    // Event handler for selection change
    const handleSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        const selectedValue = e.target.value as ESelectionType;
        console.log('Selected option:', selectedValue);

        dispatch({
            type: "selectedType",
            payload: selectedValue,
        });
    };

    // Get all selection options
    const selectionOptions = Object.values(ESelectionType);

    return (
        <div>
            <label htmlFor="selection-dropdown" className="sr-only">
                Select comparison type
            </label>
            <select
                id="selection-dropdown"
                value={state.selectedType}
                onChange={handleSelectionChange}
                style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: '1px solid #ccc',
                    fontSize: '14px',
                    minWidth: '180px'
                }}
            >
                {selectionOptions.map(option => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectOptions;