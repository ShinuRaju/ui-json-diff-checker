
import React, { useState } from "react";
import { sortByLines } from "../Utility";
import TextAreaContainerLayout from "../components/TextAreaContainerLayout";

interface SelectedInputs {
    input1: boolean;
    input2: boolean;
}

interface PrePostValue {
    pre: string;
    post: string;
}

interface FindReplace {
    find: string;
    replace: string;
}

const LineOperations = () => {
    // State management
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [selectedInputs, setSelectedInputs] = useState<SelectedInputs>({ input1: true, input2: false });
    const [prePostValue, setPrePostValue] = useState<PrePostValue>({ pre: "", post: "" });
    const [error, setError] = useState<string>("");
    const [sortAsc, setSortAsc] = useState(true);
    const [findReplace, setFindReplace] = useState<FindReplace>({ find: "", replace: "" });

    // Utility functions
    const hasNoSelectedInputs = () => !selectedInputs.input1 && !selectedInputs.input2;

    const hasEmptySelectedInputs = () => {
        return (selectedInputs.input1 && !input1.trim()) || (selectedInputs.input2 && !input2.trim());
    };

    const getLineCount = (text: string): number => {
        return text.split('\n').filter(line => line.trim() !== '').length;
    };

    const applyToSelectedInputs = (operation: (text: string) => string) => {
        if (selectedInputs.input1) {
            setInput1(operation(input1));
        }
        if (selectedInputs.input2) {
            setInput2(operation(input2));
        }
    };

    const validateInputs = (requireNonEmpty = true) => {
        if (hasNoSelectedInputs()) {
            setError("Please select at least one input");
            return false;
        }
        if (requireNonEmpty && hasEmptySelectedInputs()) {
            setError("Selected input(s) cannot be empty");
            return false;
        }
        setError("");
        return true;
    };

    // Event handlers
    // Event handlers
    const handleFindReplace = () => {
        if (!findReplace.find) {
            setError("Find value is empty");
            return;
        }
        if (!validateInputs(false)) return;

        applyToSelectedInputs(text =>
            text.split('\n')
                .map(line => line.replace(new RegExp(findReplace.find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), findReplace.replace))
                .join('\n')
        );
    };

    const handlePrependAppend = () => {
        if (!prePostValue.pre && !prePostValue.post) {
            setError("Both prepend and append values are empty");
            return;
        }
        if (!validateInputs(false)) return;

        applyToSelectedInputs(text =>
            text.split('\n')
                .map(line => `${prePostValue.pre}${line}${prePostValue.post}`)
                .join('\n')
        );
    };

    const handleTrimSpaces = () => {
        if (!validateInputs(false)) return;

        applyToSelectedInputs(text =>
            text.split('\n')
                .map(line => line.trim())
                .join('\n')
        );
    };

    const handleSort = () => {
        try {
            if (!validateInputs()) return;

            applyToSelectedInputs(text => sortByLines(text, sortAsc));
            setSortAsc(prev => !prev);
        } catch (error) {
            setError("Error occurred while sorting");
            console.error(error);
        }
    };

    const handleRemoveDuplicates = () => {
        try {
            if (!validateInputs()) return;

            applyToSelectedInputs(text => {
                const lines = text.split('\n');
                const unique = new Set(lines);
                return Array.from(unique).join('\n');
            });
        } catch (error) {
            setError("Error occurred while removing duplicates");
            console.error(error);
        }
    };

    const handleRemoveEmptyLines = () => {
        try {
            if (!validateInputs(false)) return;

            applyToSelectedInputs(text =>
                text.split('\n')
                    .filter(line => line.trim() !== '')
                    .join('\n')
            );
        } catch (error) {
            setError("Error occurred while removing empty lines");
            console.error(error);
        }
    };

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>, which: 'input1' | 'input2') => {
        setError("");
        const { value } = e.target;
        if (which === 'input1') setInput1(value);
        else setInput2(value);
    };

    // Toggle checkbox handlers
    const handleToggleInput1 = () => {
        setSelectedInputs(prev => ({ ...prev, input1: !prev.input1 }));
    };

    const handleToggleInput2 = () => {
        setSelectedInputs(prev => ({ ...prev, input2: !prev.input2 }));
    };

    // Styling constants
    const textareaStyle = {
        height: '100%',
        width: '100%',
        minWidth: 0,
        resize: 'none' as const,
        flex: 1,
        boxSizing: 'border-box' as const,
        fontFamily: 'monospace',
        fontSize: 15,
        padding: 8,
        border: '1px solid #ccc',
        borderRadius: '4px'
    };

    const inputStyle = { width: 90 };
    const buttonMinWidths = { sort: 110, duplicates: 140, trimSpaces: 110, prependAppend: 120, findReplace: 150, removeEmpty: 140 };

    // Header styles for clickable areas
    const getHeaderStyle = (isSelected: boolean) => ({
        display: 'flex',
        alignItems: 'center',
        marginBottom: 4,
        gap: 8,
        padding: '8px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        backgroundColor: isSelected ? '#fff3cd' : '#ffffff',
        border: `1px solid ${isSelected ? '#ffeaa7' : '#e0e0e0'}`,
        transition: 'all 0.2s ease',
        userSelect: 'none' as const,
        ':hover': {
            backgroundColor: isSelected ? '#fff3cd' : '#f8f9fa'
        }
    });

    return (
        <>
            <div style={{ maxWidth: 1200, margin: '0 auto', marginBottom: 16 }}>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 20,
                    justifyContent: 'flex-start',
                    minHeight: 48,
                    background: '#f8f8f8',
                    borderRadius: 8,
                    padding: '12px 16px',
                    boxSizing: 'border-box',
                }}>
                    {/* Action buttons */}
                    <button onClick={handleSort} style={{ minWidth: buttonMinWidths.sort }}>
                        Sort ({sortAsc ? 'Asc' : 'Desc'})
                    </button>
                    <button onClick={handleRemoveDuplicates} style={{ minWidth: buttonMinWidths.duplicates }}>
                        Remove Duplicates
                    </button>
                    <button onClick={handleTrimSpaces} style={{ minWidth: buttonMinWidths.trimSpaces }}>
                        Trim Spaces
                    </button>
                    <button onClick={handleRemoveEmptyLines} style={{ minWidth: buttonMinWidths.removeEmpty }}>
                        Remove Empty Lines
                    </button>

                    {/* Prepend/Append section */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 12 }}>
                        <label htmlFor="pre" style={{ marginRight: 4 }}>Prepend:</label>
                        <input
                            type="text"
                            id="pre"
                            placeholder="Prepend"
                            value={prePostValue.pre}
                            onChange={(e) => setPrePostValue(prev => ({ ...prev, pre: e.target.value }))}
                            style={inputStyle}
                        />
                        <label htmlFor="post" style={{ marginLeft: 12, marginRight: 4 }}>Append:</label>
                        <input
                            type="text"
                            id="post"
                            placeholder="Append"
                            value={prePostValue.post}
                            onChange={(e) => setPrePostValue(prev => ({ ...prev, post: e.target.value }))}
                            style={inputStyle}
                        />
                        <button onClick={handlePrependAppend} style={{ minWidth: buttonMinWidths.prependAppend, marginLeft: 8 }}>
                            Apply Pre/Post
                        </button>
                    </div>

                    {/* Find/Replace section */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 12 }}>
                        <label htmlFor="find" style={{ marginRight: 4 }}>Find:</label>
                        <input
                            type="text"
                            id="find"
                            placeholder="Find"
                            value={findReplace.find}
                            onChange={e => setFindReplace(prev => ({ ...prev, find: e.target.value }))}
                            style={inputStyle}
                        />
                        <label htmlFor="replace" style={{ marginLeft: 8, marginRight: 4 }}>Replace:</label>
                        <input
                            type="text"
                            id="replace"
                            placeholder="Replace"
                            value={findReplace.replace}
                            onChange={e => setFindReplace(prev => ({ ...prev, replace: e.target.value }))}
                            style={inputStyle}
                        />
                        <button onClick={handleFindReplace} style={{ minWidth: buttonMinWidths.findReplace, marginLeft: 8 }}>
                            Apply Find & Replace
                        </button>
                    </div>
                </div>
                {error && <div style={{ color: 'red', margin: '10px 0' }}>{error}</div>}
            </div>
            <TextAreaContainerLayout>
                {/* Input 1 */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div
                        style={getHeaderStyle(selectedInputs.input1)}
                        onClick={handleToggleInput1}
                        onMouseEnter={(e) => {
                            if (!selectedInputs.input1) {
                                e.currentTarget.style.backgroundColor = '#f8f9fa';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!selectedInputs.input1) {
                                e.currentTarget.style.backgroundColor = '#ffffff';
                            }
                        }}
                    >
                        <input
                            type="checkbox"
                            id="selectInput1"
                            checked={selectedInputs.input1}
                            onChange={(e) => e.stopPropagation()} // Prevent double toggle
                            style={{ marginRight: 6, pointerEvents: 'none' }}
                        />
                        <label htmlFor="selectInput1" style={{ fontWeight: 600, cursor: 'pointer' }}>Input 1</label>
                        <span style={{
                            fontSize: 12,
                            color: '#666',
                            backgroundColor: '#f0f0f0',
                            padding: '2px 6px',
                            borderRadius: '3px',
                            fontWeight: 500
                        }}>
                            Lines: {getLineCount(input1)}
                        </span>
                    </div>
                    <textarea
                        id="input1"
                        value={input1}
                        onChange={e => handleTextareaChange(e, 'input1')}
                        placeholder="Enter text for input 1..."
                        style={textareaStyle}
                    />
                </div>

                {/* Input 2 */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div
                        style={getHeaderStyle(selectedInputs.input2)}
                        onClick={handleToggleInput2}
                        onMouseEnter={(e) => {
                            if (!selectedInputs.input2) {
                                e.currentTarget.style.backgroundColor = '#f8f9fa';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!selectedInputs.input2) {
                                e.currentTarget.style.backgroundColor = '#ffffff';
                            }
                        }}
                    >
                        <input
                            type="checkbox"
                            id="selectInput2"
                            checked={selectedInputs.input2}
                            onChange={(e) => e.stopPropagation()} // Prevent double toggle
                            style={{ marginRight: 6, pointerEvents: 'none' }}
                        />
                        <label htmlFor="selectInput2" style={{ fontWeight: 600, cursor: 'pointer' }}>Input 2</label>
                        <span style={{
                            fontSize: 12,
                            color: '#666',
                            backgroundColor: '#f0f0f0',
                            padding: '2px 6px',
                            borderRadius: '3px',
                            fontWeight: 500
                        }}>
                            Lines: {getLineCount(input2)}
                        </span>
                    </div>
                    <textarea
                        id="input2"
                        value={input2}
                        onChange={e => handleTextareaChange(e, 'input2')}
                        placeholder="Enter text for input 2..."
                        style={textareaStyle}
                    />
                </div>
            </TextAreaContainerLayout>
        </>
    );
};

export default LineOperations;