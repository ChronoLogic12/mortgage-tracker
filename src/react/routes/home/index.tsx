import { Link } from "react-router";
import HeaderComponent from "../../../common/components/Header/index";

export const Home = () => {
	return (
		<div>
			<HeaderComponent pageTitle="Home" />
			<h1>Home</h1>
			<Link to="/mortgage-tracker">Mortgage Tracker</Link>
		</div>
	);
};
