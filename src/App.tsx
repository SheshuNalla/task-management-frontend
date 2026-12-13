import { AppProviders } from "./app/providers";
import { AppRouter } from "./app/router";
import { AuthProvider } from "./features/auth/auth.context";
import { Toaster } from "sonner";

function App() {
  return (
    <AppProviders>
      <AuthProvider>
        <AppRouter />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </AppProviders>
  );
}

export default App;