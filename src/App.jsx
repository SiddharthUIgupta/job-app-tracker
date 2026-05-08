import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import MainLLayout from "./layouts/MainLLayout";
import HomePage from "./pages/HomePage";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLLayout />}>
      <Route index element={<HomePage />} />
    </Route>
  )
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
