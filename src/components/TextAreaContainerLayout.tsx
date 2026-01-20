
import React from 'react';

export interface ITextAreaContainerLayout {
    children: React.ReactNode;
}

const TextAreaContainerLayout: React.FC<ITextAreaContainerLayout> = ({ children }) => {
    const childrenArray = React.Children.toArray(children);
    const childCount = childrenArray.length;

    // Dynamic grid columns based on child count
    const gridColumns = childCount === 1 ? '1fr' : '1fr 1fr';

    // Container styles
    const containerStyles: React.CSSProperties = {
        display: 'grid',
        gridTemplateColumns: gridColumns,
        gap: '10px',
        height: 'calc(100vh - 170px)',
        minHeight: '300px',
        width: '100%',
        boxSizing: 'border-box'
    };

    return (
        <div style={containerStyles}>
            {children}
        </div>
    );
};

export default TextAreaContainerLayout;