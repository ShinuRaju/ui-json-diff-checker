
import "./normalize.css";
import "./skeleton.css";
import { StoreProvider, useStore } from "./Store/Store";
import SelectOptions from "./components/SelectOptions";
import RenderApp from "./components/RenderApp";
import { headingStyle } from "./Styles";

function App() {
    return (
        <>
            <StoreProvider>
                <StartApp />
            </StoreProvider>
        </>
    );
}
export default App;
//===================================COMPONENTS

const StartApp = () => {
    const { state } = useStore();
    return (
        <>
            <div className="  ">
                <div style={{ display: "flex", alignItems: "center", gap: '1rem' }}>
                    <div style={headingStyle}>
                        <h2>✌️{state?.selectedType}</h2>
                        <sub> V10.0</sub>

                    </div>
                    <SelectOptions />
                </div>
                <RenderApp />
            </div>

        </>
    );
};