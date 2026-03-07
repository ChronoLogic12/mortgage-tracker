import { createBrowserRouter, createRoutesFromElements, Navigate, Route } from "react-router";
import { MortgageTracker } from "../routes/mortgage-tracker/index";

const routes = createRoutesFromElements(
	<>
		<Route path="/" Component={MortgageTracker} />
		<Route path="/mortgage-tracker" element={<Navigate to="/" replace />} />
	</>,
);

export const router = createBrowserRouter(routes);
