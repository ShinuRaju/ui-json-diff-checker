
//==================================STORE

import { createContext, Dispatch, useContext, useReducer } from "react";
import { ESelectionType, IAppState, TActionTypes, TAppDispatch } from "./store.interface";


const intialState: IAppState = {
    selectedType: ESelectionType.COMPARE_JSON,
    noOfFilesToCompare: 2
};

export const mainReducer = (
    state = intialState,
    action: TActionTypes
): IAppState => {
    switch (action.type) {
        case 'selectedType': {
            return { ...state, selectedType: action.payload };
        }
        case 'noOfFilesToCompare': {
            return { ...state, noOfFilesToCompare: action.payload };
        }
        default: {
            return state;
        }
    }
};

// Define the rootReducer if it's not defined yet
// const rootReducer = (state: IAppState, action: TActionTypes): IAppState => {
//   return {
//     mainReducer: mainReducer(state.selectionTypeState, action),
//   };
// };

const StoreContext = createContext<{
    state: IAppState;
    dispatch: TAppDispatch;
}>({ state: intialState, dispatch: () => { } });

export interface IStoreProvider {
    children: React.ReactNode;
}

export const StoreProvider: React.FC<IStoreProvider> = ({ children }) => {
    const [state, dispatch] = useReducer(mainReducer, intialState);

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error("useStore must be within a storeprovider")
    return context
}

