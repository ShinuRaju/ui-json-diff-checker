
import React from 'react';
import { useStore } from '../Store/Store';
import CompareJSON from '../pages/CompareJSON';
import HTMLCompare from '../pages/HTMLCompare';
import JSTSCompare from '../pages/JSTSCompare';
import ParseHeaders from '../pages/ParseHeaders';
import LineOperations from '../pages/LineOperations';
import { ESelectionType } from '../Store/store.interface';
import CompareTEXT from '../pages/CompareTEXT';
const RenderApp = () => {
    const { state } = useStore();
    // Component mapping for cleaner rendering logic
    const componentMap: Record<ESelectionType, React.ComponentType | null> = {
        [ESelectionType.COMPARE_JSON]: CompareJSON,
        [ESelectionType.COMPARE_TEXT]: CompareTEXT,
        [ESelectionType.PARSE_HEADERS]: ParseHeaders,
        [ESelectionType.HTML_COMPARE]: HTMLCompare,
        [ESelectionType.JSTS_COMPARE]: JSTSCompare,
        [ESelectionType.LINE_OPERATIONS]: LineOperations
    };
    // Get the appropriate component based on selected type
    const SelectedComponent = state?.selectedType ? componentMap[state.selectedType] : null;
    // If no valid selection, return null or a default component
    if (!SelectedComponent) {
        return (
            <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                Please select an option from the menu
            </div>
        );
    }
    return (
        <div>
            <SelectedComponent />
        </div>
    );
};
export default RenderApp