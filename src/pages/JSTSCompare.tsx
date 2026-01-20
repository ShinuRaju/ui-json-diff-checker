
import React, { useState } from 'react';
import EditView from '../components/EditView';
import DiffView from '../components/DiffView';
import beautify from 'js-beautify';

const JSTSCompare = () => {
    // State management
    const [textInput1, setTextInput1] = useState("");
    const [textInput2, setTextInput2] = useState("");
    const [viewDiff, setViewDiff] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // JS/TS formatting configuration
    const formatOptions: beautify.JSBeautifyOptions = {
        indent_size: 2,
        indent_char: ' ',
        preserve_newlines: true,
        max_preserve_newlines: 1,
        space_before_conditional: true,
        jslint_happy: false,
        space_in_paren: false,
        break_chained_methods: false,
    };

    // Utility functions
    const validateInputs = (): boolean => {
        if (!textInput1) {
            setError("CODE - 1 is empty");
            return false;
        }
        if (!textInput2) {
            setError("CODE - 2 is empty");
            return false;
        }
        setError(null);
        return true;
    };

    const formatBothInputs = (): { formatted1: string; formatted2: string } => {
        const formatted1 = beautify.js(textInput1, formatOptions);
        const formatted2 = beautify.js(textInput2, formatOptions);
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

    const handleFormatCode = (): void => {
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
                        <button onClick={handleFormatCode} style={{ marginRight: 8 }}>
                            Format JS/TS
                        </button>
                    </div>
                    <EditView
                        jsonInput1={textInput1}
                        jsonInput2={textInput2}
                        handleChange={handleChange}
                        handleClick={handleCompare}
                        error={error}
                        placeHolderLeft="Enter JavaScript/TypeScript Code"
                        placeHolderRight="Enter JavaScript/TypeScript Code"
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

export default JSTSCompare;