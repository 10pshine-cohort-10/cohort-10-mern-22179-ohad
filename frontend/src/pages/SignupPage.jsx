import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function SignupPage() {
    useEffect(() => {
        document.title = "Create Account | WriteDown"
    }, [])

    const [avatarName, setAvatarName] = useState("");
    const [fullname, setFullname] = useState("")
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false)

    const validateForm = () => {

        if (fullname.trim().length < 3) {
            setError("Full name must be at least 3 characters");
            return false;
        }

        if (username.trim().length < 3) {
            setError("Username must be at least 3 characters");
            return false;
        }

        if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
            setError("Username can only contain letters, numbers, and underscores");
            return false;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return false;
        }

        setError("");
        return true;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const isValid = validateForm();
        if (!isValid) return;

        const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
        if (!apiUrl) {
            setError("Set VITE_API_URL to connect the NotesApp backend.");
            return;
        }

        const formData = new FormData();
        formData.append("fullName", fullname.trim());
        formData.append("username", username.trim());
        formData.append("email", email.trim());
        formData.append("password", password);

        const file = event.currentTarget.elements.avatar.files[0];
        if (file) {
            formData.append("avatar", file);
        }

        try {
            setLoading(true);

            const response = await fetch(`${apiUrl}/users/register`, {
                method: "POST",
                credentials: "include",
                body: formData,
            });
            const data = await response.json();

            if (!response.ok) {
                setError(data?.message || "Could not create your account. Please try again.");
                return;
            }

            setShowSuccess(true);
        } catch {
            setError("Could not create your account. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (showSuccess) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-paper px-6 text-center">
                <div>
                    <h1 className="text-2xl font-bold">Account created!</h1>
                    <p className="mt-2 text-sm text-muted">Continue to log in to NotesApp.</p>
                    <Link to="/login" className="button-primary mt-4">Continue</Link>
                </div>
            </section>
        );
    }

    return (
        <section id="signup" className="flex min-h-screen w-full flex-col bg-paper py-8">
            <form
                onSubmit={handleSubmit}
                className="flex flex-1 flex-col items-center justify-center px-6"
            >
                <div className="flex flex-col items-center text-center">
                    <Link to="/" className="text-base font-bold text-purple">NotesApp</Link>
                    <h1 className="mt-3 text-xl font-extrabold text-[#14151a] sm:text-2xl">
                        Create your account
                    </h1>
                    <p className="mt-1 text-xs text-[#8a8a8a]">
                        Your personal notes workspace.
                    </p>
                </div>

                {/*Input Fields */}
                <div className="mt-6 w-full max-w-sm space-y-3">
                    <div>
                        <label htmlFor="fullname" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Full name <span className="text-purple">*</span>
                        </label>
                        <input
                            id="fullname"
                            name="fullname"
                            type="text"
                            placeholder="Enter your full name"
                            required
                            className="mt-1 w-full rounded-sm border border-[#eee7db] bg-[#faf7f2] px-4 py-2 text-sm text-[#14151a] placeholder:text-[#a3a3a3] outline-none transition-colors focus:border-purple focus:bg-white focus:ring-2 focus:ring-purple/20"
                            onChange={(e) => {
                                setFullname(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <label htmlFor="username" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Username <span className="text-purple">*</span>
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            placeholder="Enter your username"
                            required
                            className="mt-1 w-full rounded-sm border border-[#eee7db] bg-[#faf7f2] px-4 py-2 text-sm text-[#14151a] placeholder:text-[#a3a3a3] outline-none transition-colors focus:border-purple focus:bg-white focus:ring-2 focus:ring-purple/20"
                            onChange={(e) => {
                                setUsername(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Email <span className="text-purple">*</span>
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your@example.com"
                            required
                            className="mt-1 w-full rounded-sm border border-[#eee7db] bg-[#faf7f2] px-4 py-2 text-sm text-[#14151a] placeholder:text-[#a3a3a3] outline-none transition-colors focus:border-purple focus:bg-white focus:ring-2 focus:ring-purple/20"
                            onChange={(e) => {
                                setEmail(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Password <span className="text-purple">*</span>
                        </label>
                        <div className="relative mt-1">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                required
                                className="w-full rounded-sm border border-[#eee7db] bg-[#faf7f2] px-4 py-2 pr-10 text-sm text-[#14151a] placeholder:text-[#a3a3a3] outline-none transition-colors focus:border-purple focus:bg-white focus:ring-2 focus:ring-purple/20"
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                }}
                            />
                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-3 flex items-center justify-center text-[#bfbfbf] transition-colors hover:text-[#f96c4c]"
                            >
                                {showPassword ? (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                ) : (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                        <circle cx="12" cy="12" r="3" />
                                        <path d="M4 4l16 16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="avatar" className="text-[11px] font-semibold uppercase tracking-wide text-[#6b6b6b]">
                            Avatar
                        </label>
                        <label
                            htmlFor="avatar"
                            className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-[#eee7db] bg-[#faf7f2] px-4 py-2 text-sm text-[#8a8a8a] transition-colors hover:border-purple hover:text-purple"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 16V4M12 4l-4 4M12 4l4 4" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            {avatarName || "Upload avatar"}
                        </label>
                        <input
                            id="avatar"
                            name="avatar"
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => setAvatarName(e.target.files?.[0]?.name || "")}
                        />
                    </div>

                    {error ?
                        <div role="alert" className="w-full text-center text-red-700 text-sm" >{error}</div> :
                        ""}

                    {loading ?
                        <button
                            className="w-full rounded-sm bg-purple px-6 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-purple/90"
                            disabled
                        >
                            Creating Account...
                        </button> :
                        <button
                            type="submit"
                            className="w-full rounded-sm cursor-pointer bg-purple px-6 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-purple/90"

                        >
                            Sign Up
                        </button>}

                    <p className="text-center text-xs text-[#6b6b6b]">
                        Already have an account?{" "}
                        <Link to="/login" className="font-semibold text-purple hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </form>

        </section>
    );
}
