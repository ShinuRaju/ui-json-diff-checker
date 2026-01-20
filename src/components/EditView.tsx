
import React from 'react';
import ActionButton from './ActionButton';
import TextArea from './TextArea';
import TextAreaContainerLayout from './TextAreaContainerLayout';
export interface IEditView {
    jsonInput1: string;
    jsonInput2: string;
    handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    error: string | null;
    handleClick: () => void;
    placeHolderLeft: string;
    placeHolderRight: string;
    handleSort?: (name: string) => void;
}
const EditView: React.FC<IEditView> = ({
    jsonInput1,
    jsonInput2,
    handleChange,
    error,
    handleClick,
    placeHolderLeft,
    placeHolderRight,
    handleSort
}) => {
    return (
        <>
            <ActionButton compareClick={handleClick} error={error} />

            <div>
                <TextAreaContainerLayout>
                    <TextArea
                        value={jsonInput1}
                        name="input1"
                        handleChange={handleChange}
                        title="LEFT"
                        handleSortByLine={handleSort}
                    />
                    <TextArea
                        value={jsonInput2}
                        name="input2"
                        handleChange={handleChange}
                        title="RIGHT"
                        handleSortByLine={handleSort}
                    />
                </TextAreaContainerLayout>
            </div>
        </>
    );
};
export default EditView;

