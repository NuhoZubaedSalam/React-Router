import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './components/Home/home';
import Shop from './components/Shop/shop';
import "./App.css";
import Main from "./layout/Main";

const primaryRouter = createBrowserRouter([
  {
    path: '/',
    element: <Main></Main>,
    children: [
      {
        path: '/home',
        element: <Home></Home>
      },
      {
        path: '/shop',
        element: <Shop></Shop>
      },
    ]
  }
])

function App() {
  return (
    <RouterProvider router={primaryRouter}></RouterProvider>
  )
}

export default App;
