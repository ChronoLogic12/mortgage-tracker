import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import { Home } from "../routes/home/index";
import { MortgageTracker } from "../routes/mortgage-tracker/index";

const routes = createRoutesFromElements(
	<>
		<Route index Component={Home} />
		<Route path="mortgage-tracker" Component={MortgageTracker} />
	</>,
);

export const router = createBrowserRouter(routes);
