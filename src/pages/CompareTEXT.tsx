
import React, { useState } from "react";
import EditView from "../components/EditView";
import DiffView from "../components/DiffView";
import { sortByLines } from "../Utility";

const CompareTEXT = () => {
    const [textInput1, setTextInput1] = useState("");
    const [textInput2, setTExtInput2] = useState("");
    const [viewDiff, setViewDiff] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [sortAsc, setSortAsc] = useState(true);

    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setError(null);
        const { name, value } = e.target;
        const content = value;
        if (name === "input1") setTextInput1(content);
        else setTExtInput2(content);
    }

    async function handleClick() {
        try {
            if (!textInput1) throw new Error("TEXT - 1 is empty");
            if (!textInput2) throw new Error("TEXT - 2 is empty");
            setTextInput1(textInput1);
            setTExtInput2(textInput2);
            setViewDiff(true);
        } catch (e: unknown) {
            if (e instanceof Error) setError(e?.message);
        }
    }

    const handleSort = (name: string) => {
        if (name === "input1") setTextInput1(sortByLines(textInput1, sortAsc));
        else setTExtInput2(sortByLines(textInput2, sortAsc));
        setSortAsc((prev) => !prev);
    };

    return (
        <>
            {!viewDiff && (
                <EditView
                    jsonInput1={textInput1}
                    jsonInput2={textInput2}
                    handleChange={handleChange}
                    handleClick={handleClick}
                    error={error}
                    placeHolderLeft="Enter Text"
                    placeHolderRight="Enter Text"
                    handleSort={handleSort}
                />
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

export default CompareTEXT;