import { useOutletContext } from "react-router";

export default function ProfilePage() {
    const user = useOutletContext();
    const name = user.fullName || user.username || "Your account";

    return (
        <section className="max-w-5xl px-4 lg:px-16 py-8 md:py-8">
            <h1 className="font-display text-4xl tracking-tight">Profile</h1>
            <div className="mt-8 max-w-xl overflow-hidden rounded-xl border border-line bg-white">
                <div className="h-24 bg-lavender" />
                <div className="px-6 pb-6 sm:px-8">
                    <div className="-mt-10 grid size-20 place-items-center overflow-hidden rounded-full border-4 border-white bg-purple text-2xl font-semibold text-white">
                        {user.avatar ? <img src={user.avatar} alt="" className="size-full object-cover" /> : name.charAt(0).toUpperCase()}
                    </div>
                    <h2 className="mt-3 break-words font-display text-3xl">{name}</h2>
                    <dl className="mt-5 divide-y divide-line border-y border-line">
                        <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
                            <dt className="text-sm font-semibold">Username</dt>
                            <dd className="break-all text-muted">{user.username || "Unavailable"}</dd>
                        </div>
                        <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
                            <dt className="text-sm font-semibold">Email</dt>
                            <dd className="break-all text-muted">{user.email || "Unavailable"}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}
