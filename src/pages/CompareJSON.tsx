
import React, { useState } from 'react';
import { isValidJsonWithLine, sortJsonKeys } from '../Utility';
import EditView from '../components/EditView';
import DiffView from '../components/DiffView';

const CompareJSON = () => {
    // State management
    const [jsonInput1, setJsonInput1] = useState("");
    const [jsonInput2, setJsonInput2] = useState("");
    const [viewDiff, setViewDiff] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Utility functions
    const validateInputs = (): boolean => {
        if (!jsonInput1) {
            setError("JSON - 1 is empty");
            return false;
        }
        if (!jsonInput2) {
            setError("JSON - 2 is empty");
            return false;
        }
        return true;
    };

    const validateAndFormatJson = async (): Promise<{ formatted1: string; formatted2: string }> => {
        const [json1, json2] = await Promise.all([
            isValidJsonWithLine(jsonInput1),
            isValidJsonWithLine(jsonInput2)
        ]);

        if (!json1.isValid) throw new Error("Error in JSON - 1");
        if (!json2.isValid) throw new Error("Error in JSON - 2");

        const parsed1 = JSON.parse(jsonInput1);
        const parsed2 = JSON.parse(jsonInput2);

        const formatted1 = JSON.stringify(sortJsonKeys(parsed1), null, 2);
        const formatted2 = JSON.stringify(sortJsonKeys(parsed2), null, 2);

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

        if (name === "input1") setJsonInput1(value);
        else setJsonInput2(value);
    };

    const handleCompare = async (): Promise<void> => {
        try {
            if (!validateInputs()) return;

            const { formatted1, formatted2 } = await validateAndFormatJson();

            setJsonInput1(formatted1);
            setJsonInput2(formatted2);
            setViewDiff(true);
        } catch (e: unknown) {
            handleError(e);
        }
    };

    // Helper function to safely parse and stringify JSON
    const formatJsonForDisplay = (jsonString: string): string => {
        try {
            return JSON.stringify(JSON.parse(jsonString), null, 2);
        } catch {
            return jsonString; // Return original if parsing fails
        }
    };
    return (
        <>
            {!viewDiff && (
                <EditView
                    jsonInput1={jsonInput1}
                    jsonInput2={jsonInput2}
                    handleChange={handleChange}
                    handleClick={handleCompare}
                    error={error}
                    placeHolderLeft="Enter JSON"
                    placeHolderRight="Enter JSON"
                />
            )}
            {viewDiff && (
                <DiffView
                    jsonInput1={formatJsonForDisplay(jsonInput1)}
                    jsonInput2={formatJsonForDisplay(jsonInput2)}
                    setViewDiff={setViewDiff}
                />
            )}
        </>
    );
};

export default CompareJSON