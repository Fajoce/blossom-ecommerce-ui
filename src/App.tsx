import AppRouter from "./routes/AppRouter";
import AppSnackbar
from "./shared/components/AppSnackbar";


function App() {

    return (
        <>
            <AppRouter />

            <AppSnackbar />
        </>
    );
}


export default App;