//components
import React from 'react';
import { buttonContainer, errorColor } from './DiffView';
export interface IActionButtonProps {
    compareClick?: () => void;
    copyClick?: () => void;
    performDiffClick?: () => void;
    parseHeadersClick?: () => void;
    sortHandler?: () => void;
    error?: string | null;
}
const ActionButton: React.FC<IActionButtonProps> = ({
    sortHandler,
    parseHeadersClick,
    compareClick,
    error,
    copyClick,
    performDiffClick
}) => {
    // Button configurations for cleaner rendering
    const buttonConfigs = [
        { handler: compareClick, text: "Compare", key: "compare" },
        { handler: performDiffClick, text: "Perform New Diff", key: "diff" },
        { handler: parseHeadersClick, text: "Parse Headers", key: "parse" },
        { handler: sortHandler, text: "Sort", key: "sort" },
        { handler: copyClick, text: "📑 Screen Shot", key: "copy", className: "button" }
    ];
    return (
        <div style={buttonContainer}>
            {buttonConfigs.map(({ handler, text, key, className = "button button-primary" }) =>
                handler && (
                    <button key={key} className={className} onClick={handler}>
                        {text}
                    </button>
                )
            )}
            {error && <p style={errorColor}>{error}</p>}
        </div>
    );
};
export default ActionButton;
