import App from './App';
import {ThemeProvider} from "./src/context/ThemeContext";
import {registerRootComponent} from "expo";

function Root() {
    return (
        <ThemeProvider>
            <App />
        </ThemeProvider>
    )
}

registerRootComponent(Root);