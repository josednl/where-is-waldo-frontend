import { createBrowserRouter } from "react-router-dom";
import App from "@/App.tsx";
import ErrorPage from "components/error/ErrorPage";
import Home from "pages/home/Home.tsx";
import GameSelector from "pages/game-selector/GameSelector";
import Game from "pages/game/Game";
import { gamesLoader } from "@/pages/game-selector/gamesLoader";
import { singleGameLoader } from "@/pages/game/singleGameLoader";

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
                loader: gamesLoader
            },
            {
                path: 'game/:slug',
                element: <Game />,
                loader: singleGameLoader
            }
        ]
    }
]);

export default router;
