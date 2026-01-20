

import React, { useState } from 'react';
import EditView from '../components/EditView';
import DiffView from '../components/DiffView';
import beautify from 'js-beautify';

const HTMLCompare = () => {
    // State management
    const [textInput1, setTextInput1] = useState("");
    const [textInput2, setTextInput2] = useState("");
    const [viewDiff, setViewDiff] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // HTML formatting configuration
    const formatOptions: beautify.HTMLBeautifyOptions = {
        indent_size: 2,
        wrap_attributes: 'auto',
        wrap_line_length: 0,
        preserve_newlines: true,
        max_preserve_newlines: 1,
        unformatted: [],
        content_unformatted: []
    };

    // Utility functions
    const validateInputs = (): boolean => {
        if (!textInput1) {
            setError("TEXT - 1 is empty");
            return false;
        }
        if (!textInput2) {
            setError("TEXT - 2 is empty");
            return false;
        }
        setError(null);
        return true;
    };

    const formatBothInputs = (): { formatted1: string; formatted2: string } => {
        const formatted1 = beautify.html(textInput1, formatOptions);
        const formatted2 = beautify.html(textInput2, formatOptions);
        return { formatted1, formatted2 };
    };

    const handleError = (e: unknown): void => {
        if (e instanceof Error) {
            setError(e.message);
        }
    };

    // Event handlers
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
        setError(null);
        const { name, value } = e.target;

        if (name === "input1") setTextInput1(value);
        else setTextInput2(value);
    };

    const handleFormatHtml = (): void => {
        try {
            const { formatted1, formatted2 } = formatBothInputs();
            setTextInput1(formatted1);
            setTextInput2(formatted2);
        } catch (e: unknown) {
            handleError(e);
        }
    };

    const handleCompare = (): void => {
        try {
            if (!validateInputs()) return;

            const { formatted1, formatted2 } = formatBothInputs();
            setTextInput1(formatted1);
            setTextInput2(formatted2);
            setViewDiff(true);
        } catch (e: unknown) {
            handleError(e);
        }
    };

    return (
        <>
            {!viewDiff && (
                <>
                    <div style={{ marginBottom: 10 }}>
                        <button onClick={handleFormatHtml} style={{ marginRight: 8 }}>
                            Format HTML
                        </button>
                    </div>
                    <EditView
                        jsonInput1={textInput1}
                        jsonInput2={textInput2}
                        handleChange={handleChange}
                        handleClick={handleCompare}
                        error={error}
                        placeHolderLeft="Enter HTML "
                        placeHolderRight="Enter HTML "
                    />
                </>
            )}
            {viewDiff && (
                <DiffView
                    jsonInput1={textInput1}
                    jsonInput2={textInput2}
                    setViewDiff={setViewDiff}
                />
            )}
        </>
    );
};

export default HTMLCompare