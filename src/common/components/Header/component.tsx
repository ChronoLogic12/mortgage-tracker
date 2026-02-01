import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import StyledBox from "./styles";
import type { Props } from "./props";

export default function Header({ pageTitle }: Props) {
	return (
		<StyledBox sx={{ flexGrow: 1, mb: 10 }}>
			<AppBar position="fixed" color="primary" enableColorOnDark>
				<Toolbar>
					<IconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
						<MenuIcon />
					</IconButton>

					<Typography variant="h6" sx={{ flexGrow: 1 }}>
						Mortgage Tracker{pageTitle ? `: ${pageTitle}` : ""}
					</Typography>
				</Toolbar>
			</AppBar>
		</StyledBox>
	);
}
