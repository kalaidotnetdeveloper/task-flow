import App from "../App";
import dashboard from "../pages/dashboard";

export const appRoutes = [
  {
    path: "/",
    element: <App />, // ✅ JSX element, not string
  },
  {
    path: "/dashboard",
    element: <dashboard />, // ✅ correct component reference
  },
];
