import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./Page/Home";

const Router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
]);

export default Router;
