import { RouterProvider } from "react-router";
import { router } from "../src/react/routes/bundle";

function App() {
	return <RouterProvider router={router} />;
}

export default App;
