import { useState } from "react";
import { Navigate, NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

const navigation = [
    { label: "Notes", path: "/dashboard" },
    { label: "Profile", path: "/dashboard/profile" },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");
    const { user, loading, logout } = useAuth()
    const name = user?.fullName || user?.username || "Your account";

    async function handleLogout() {
        setLoggingOut(true);
        setLogoutError("");

        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            setLogoutError("Could not log out. Try again.");
        } finally {
            setLoggingOut(false);
        }
    }

    if (loading) {
        return <p role="status" className="p-8 text-muted">Loading your workspace…</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-dvh bg-paper md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
            <aside className="flex flex-col gap-6 border-b border-line bg-white px-5 py-5 md:sticky md:top-0 md:h-dvh md:border-r md:border-b-0 md:px-6 md:py-8">
                <div className="flex items-center justify-between gap-3 md:block">
                    <NavLink to="/dashboard" className="inline-flex w-fit items-center gap-2.5 font-display text-[1.65rem] leading-none tracking-tight">
                        <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-purple font-sans text-sm font-bold text-white">W</span>
                        WriteDown
                    </NavLink>
                    <button type="button" onClick={handleLogout} disabled={loggingOut} className="rounded-md px-2 py-2 text-sm font-semibold text-muted hover:bg-paper disabled:opacity-50 md:hidden">
                        {loggingOut ? "Logging out…" : "Log out"}
                    </button>
                </div>

                <nav aria-label="Dashboard" className="flex gap-2 md:mt-4 md:flex-col">
                    {navigation.map(({ label, path }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === "/dashboard"}
                            className={({ isActive }) =>
                                `rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${isActive ? "bg-lavender text-purple" : "text-muted hover:bg-paper hover:text-ink"}`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="md:mt-auto">
                    {logoutError && <p role="alert" className="text-sm text-red-700">{logoutError}</p>}
                    <div className="hidden border-t border-line pt-5 md:block">
                        <NavLink to="/dashboard/profile" className="flex items-center gap-3 rounded-lg p-2 hover:bg-paper">
                            <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-lavender font-semibold text-purple">
                                {user.avatar ? <img src={user.avatar} alt="" className="size-full object-cover" /> : name.charAt(0).toUpperCase()}
                            </span>
                            <span className="min-w-0">
                                <span className="block truncate text-sm font-semibold">{name}</span>
                                {user.username && <span className="block truncate text-sm text-muted">@{user.username}</span>}
                            </span>
                        </NavLink>
                        <button type="button" onClick={handleLogout} disabled={loggingOut} className="mt-3 min-h-11 w-full rounded-lg border border-line px-3 text-left text-sm font-semibold text-muted hover:bg-paper hover:text-ink disabled:opacity-50">
                            {loggingOut ? "Logging out…" : "Log out"}
                        </button>
                    </div>
                </div>
            </aside>
            <main className="min-w-0">
                <Outlet context={user} />
            </main>
        </div>
    );
}
