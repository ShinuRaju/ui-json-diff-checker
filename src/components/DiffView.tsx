
// Styles
export const buttonContainer = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
};
export const errorColor = {
    color: "red"
};

import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import ReactDiffViewer, { DiffMethod } from "react-diff-viewer";
import ActionButton from './ActionButton';
export interface IDiffView {
    jsonInput1: string;
    jsonInput2: string;
    setViewDiff: React.Dispatch<React.SetStateAction<boolean>>;
}
const DiffView: React.FC<IDiffView> = ({
    jsonInput1,
    jsonInput2,
    setViewDiff,
}) => {
    // State and refs
    const divRef = useRef<HTMLDivElement>(null);
    const [isCopying, setIsCopying] = useState(false);
    // Utility function for screenshot capture
    const captureScreenshot = async (): Promise<void> => {
        if (!divRef.current) {
            console.error("Reference to div not found");
            return;
        }
        setIsCopying(true);
        try {
            const canvas = await html2canvas(divRef.current);

            return new Promise((resolve, reject) => {
                canvas.toBlob((blob: any) => {
                    if (blob) {
                        const item = new ClipboardItem({ "image/png": blob });
                        navigator.clipboard
                            .write([item])
                            .then(() => {
                                console.log("Screenshot copied to clipboard");
                                resolve();
                            })
                            .catch(reject);
                    } else {
                        reject(new Error("Failed to create blob"));
                    }
                });
            });
        } catch (error) {
            console.error("Error capturing screenshot:", error);
            throw error;
        } finally {
            setIsCopying(false);
        }
    };
    // Event handlers
    const handleBackToDiff = (): void => {
        setViewDiff(false);
    };
    const handleCopyScreenshot = async (): Promise<void> => {
        try {
            await captureScreenshot();
        } catch (error) {
            console.error("Failed to copy screenshot:", error);
        }
    };
    return (
        <>
            <ActionButton
                performDiffClick={handleBackToDiff}
                copyClick={handleCopyScreenshot}
            />
            <div ref={divRef}>
                <ReactDiffViewer
                    oldValue={jsonInput1}
                    newValue={jsonInput2}
                    splitView={true}
                    compareMethod={DiffMethod.WORDS}
                    useDarkTheme={false}
                    leftTitle="Original"
                    rightTitle="Modified"
                />
            </div>

            {isCopying && (
                <div style={{ textAlign: 'center', margin: '10px 0', color: '#666' }}>
                    Capturing screenshot...
                </div>
            )}
        </>
    );
};
export default DiffView;