
import { Dispatch } from "react";

export enum ESelectionType {
    COMPARE_JSON = 'JSON Comparator',
    COMPARE_TEXT = 'Text Comparator',
    PARSE_HEADERS = 'Fetch Generator',
    HTML_COMPARE = 'HTML Comparator',
    LINE_OPERATIONS = 'Line Utilities',
    JSTS_COMPARE = 'JS/TS Comparator',
}

export interface IAppState {
    selectedType: ESelectionType;
    noOfFilesToCompare: number
}




//==========================================

export interface ISelectionTypeAction {
    type: 'selectedType';
    payload: ESelectionType;
}

export interface INoOfFilestToCompareAction {
    type: 'noOfFilesToCompare';
    payload: number;
}

export type TActionTypes = ISelectionTypeAction | INoOfFilestToCompareAction
export type TAppDispatch = Dispatch<TActionTypes>;
