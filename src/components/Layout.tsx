import { Link, Outlet, useLocation } from "react-router-dom";
import { MailOpen, Users, BarChart3, Send, Settings,LogOutIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
	{ name: "Dashboard", href: "/", icon: BarChart3 },
	{ name: "Contacts", href: "/contacts", icon: Users },
	{ name: "Campaigns", href: "/campaigns", icon: Send },
	{ name: "Analytics", href: "/analytics", icon: MailOpen },
	{ name: "Settings", href: "/settings", icon: Settings },
];

export const Layout = ({ children }: { children?: React.ReactNode }) => {
	const location = useLocation();

	return (
		<div className="min-h-screen bg-background">
			<nav className="border-b bg-card">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="flex h-16 items-center justify-between">
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
								<MailOpen className="h-6 w-6 text-primary-foreground" />
							</div>
							<span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
								MailFlow
							</span>
						</div>
						<div className="flex gap-1">
							{navigation.map((item) => {
								const isActive = location.pathname === item.href;
								return (
									<Link
										key={item.name}
										to={item.href}
										className={cn(
											"flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
											isActive
												? "bg-accent text-accent-foreground"
												: "text-muted-foreground hover:bg-muted hover:text-foreground"
										)}
									>
										<item.icon className="h-4 w-4" />
										<span className="hidden sm:inline">
											{item.name}
										</span>
									</Link>
								);
							})}
							<button
								onClick={() => {
									localStorage.removeItem("authToken");
									window.location.href = "/login";
								}}
								className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium 
                           text-red-500 hover:bg-red-500/10 transition-colors"
							>
								<LogOutIcon className="h-4 w-4" />
								<span className="hidden sm:inline">Logout</span>
							</button>
						</div>
					</div>
				</div>
			</nav>
			<main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
				{children ?? <Outlet />}
			</main>
		</div>
	);
};
