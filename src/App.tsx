import AppRouter from "./router/AppRouter";
import { AppProvider } from "./contexts/AppProvider";

function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default App;
