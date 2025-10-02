import { createBrowserRouter } from "react-router-dom";
import App from "@/App.tsx";
import ErrorPage from "components/error/ErrorPage";
import Home from "pages/home/Home.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />
            }
        ]
    }
]);

export default router;
