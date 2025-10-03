import { createBrowserRouter } from "react-router-dom";
import App from "@/App.tsx";
import ErrorPage from "components/error/ErrorPage";
import Home from "pages/home/Home.tsx";
import GameSelector from "pages/game-selector/GameSelector";
import Game from "@/pages/game/Game";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "games",
                element: <GameSelector />,
            },
            {
                path: 'game/:slug',
                element: <Game />
            }
        ]
    }
]);

export default router;
