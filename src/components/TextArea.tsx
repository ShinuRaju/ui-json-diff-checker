
import React from 'react';
import { textAreaStyles, titleP } from '../Styles';

export interface ITextArea {
    title?: string;
    value: string;
    name: string;
    handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    handleSortByLine?: (name: string) => void;
}

const TextArea: React.FC<ITextArea> = ({
    value,
    name,
    handleChange,
    title,
    handleSortByLine
}) => {
    // Utility functions
    const getLineCount = (): number => {
        return value.split('\n').filter(line => line.trim() !== '').length;
    };

    const handleSortClick = (): void => {
        if (handleSortByLine) {
            handleSortByLine(name);
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Header section with title, line count, and sort button */}
            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "8px",
                padding: "4px 0"
            }}>
                {title && (
                    <p style={titleP}>{title}</p>
                )}

                <p style={{
                    fontSize: "12px",
                    color: "#666",
                    margin: 0,
                    fontWeight: "500"
                }}>
                    Lines: {getLineCount()}
                </p>

                {handleSortByLine && (
                    <button
                        className="button button-primary"
                        onClick={handleSortClick}
                        style={{
                            fontSize: "12px",
                            padding: "4px 8px",
                            minHeight: "28px"
                        }}
                    >
                        Sort By Line
                    </button>
                )}
            </div>

            {/* Text area */}
            <textarea
                className="full-height"
                value={value}
                name={name}
                onChange={handleChange}
                style={textAreaStyles}
                placeholder={title ? `Enter ${title.toLowerCase()} content...` : "Enter content..."}
            />
        </div>
    );
};

export default TextArea;