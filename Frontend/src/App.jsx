import "./App.css";
import FacialExpression from "./Components/FacialExpression";
import Admin from "./Components/Admin";
import Login from "./Components/Login";
import Register from "./Components/Register";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <FacialExpression />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/wp-admin",
    element: <Admin />,
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;