import { useEffect, useRef, useState } from "react";

const notesUrl = `${(import.meta.env.VITE_API_URL || "/api/v1").replace(/\/+$/, "")}/notes`;

async function requestNotes(path = "", options = {}) {
    const response = await fetch(`${notesUrl}${path}`, {
        credentials: "include",
        ...options,
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(result?.message || "Something went wrong. Try again.");
    }

    return result?.data;
}

export default function NotesPage() {
    const dialog = useRef(null);
    const [view, setView] = useState("active");
    const [notes, setNotes] = useState([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [refresh, setRefresh] = useState(0);

    const [dialogNote, setDialogNote] = useState(null);
    const [dialogMode, setDialogMode] = useState("edit");
    const [content, setContent] = useState("");
    const [dialogError, setDialogError] = useState("");
    const [pending, setPending] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadNotes() {
            setLoading(true);
            setError("");

            try {
                const result = await requestNotes(view === "archived" ? "/archived" : "/", {
                    signal: controller.signal,
                });
                const list = Array.isArray(result) ? result : result?.notes;
                if (!Array.isArray(list)) {
                    throw new Error("The server did not return a notes list.");
                }
                if (!controller.signal.aborted) setNotes(list);
            } catch (err) {
                if (!controller.signal.aborted) setError(err.message);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        loadNotes();
        return () => controller.abort();
    }, [view, refresh]);

    const filteredNotes = notes.filter((note) =>
        note.content.toLowerCase().includes(query.trim().toLowerCase())
    );

    function changeView(nextView) {
        if (view === nextView) return;
        setLoading(true);
        setQuery("");
        setNotice("");
        setView(nextView);
    }

    function openDialog(note = null, mode = "edit") {
        setDialogNote(note);
        setDialogMode(mode);
        setContent(note?.content || "");
        setDialogError("");
        dialog.current.showModal();
    }

    async function changeNote(path, options, doneMessage, inDialog = false) {
        if (pending) return;
        setPending(path);
        setNotice("");
        setDialogError("");

        try {
            await requestNotes(path, options);
            if (inDialog) dialog.current.close();
            if (path === "/create-note") {
                setView("active");
                setQuery("");
            }
            setNotice(doneMessage);
            setRefresh((value) => value + 1);
        } catch (err) {
            if (inDialog) setDialogError(err.message);
            else setNotice(err.message);
        } finally {
            setPending("");
        }
    }

    function submitNote(event) {
        event.preventDefault();

        if (dialogMode === "delete") {
            return changeNote(`/${dialogNote._id}`, { method: "DELETE" }, "Note deleted.", true);
        }

        const text = content.trim();
        if (!text) {
            setDialogError("Write something before saving.");
            return;
        }

        return changeNote(dialogNote ? `/${dialogNote._id}` : "/create-note", {
            method: dialogNote ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: text }),
        }, dialogNote ? "Note updated." : "Note created.", true);
    }

    return (
        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 md:py-8 lg:px-4">
            <header className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-7">
                <div>
                    <h1 className="font-display text-4xl tracking-tight">Notes</h1>
                    <p className="mt-3 text-base text-muted">Capture an idea now. Pick it up whenever you need it.</p>
                </div>
                <button type="button" className="button-primary gap-2 disabled:opacity-50" disabled={Boolean(pending)} onClick={() => openDialog()}>
                    <span aria-hidden="true" className="text-lg leading-none">+</span> New note
                </button>
            </header>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div role="group" aria-label="Notes view" className="inline-flex rounded-xl border border-line bg-white p-1">
                    {["active", "archived"].map((tab) => (
                        <button key={tab} type="button" aria-pressed={view === tab} onClick={() => changeView(tab)}
                            className="rounded-lg px-4 py-2 text-sm font-semibold capitalize text-muted hover:text-purple aria-pressed:bg-lavender aria-pressed:text-purple">
                            {tab}
                        </button>
                    ))}
                </div>
                <input type="search" aria-label={`Search ${view} notes`} placeholder="Search notes"
                    value={query} onChange={(event) => setQuery(event.target.value)}
                    className="min-h-11 w-full rounded-xl border border-line bg-white px-4 text-base placeholder:text-muted sm:w-64" />
            </div>

            <div aria-live="polite" className="min-h-9 pt-3 text-sm font-medium text-purple">{notice}</div>

            {loading ? (
                <p role="status" className="rounded-xl border border-line bg-white p-6 text-muted">Loading notes…</p>
            ) : error ? (
                <div className="rounded-xl border border-line bg-white p-6">
                    <p role="alert" className="text-red-700">{error}</p>
                    <button type="button" className="mt-3 text-sm font-semibold text-purple underline" onClick={() => setRefresh((value) => value + 1)}>Try again</button>
                </div>
            ) : filteredNotes.length ? (
                <ul className="grid items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                    {filteredNotes.map((note) => (
                        <li key={note._id} className="flex flex-col rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
                            <p className="whitespace-pre-wrap wrap-anywhere p-5 text-base leading-relaxed">
                                {note.content}
                            </p>    
                            <div className="flex flex-wrap items-center gap-4 border-t border-line px-5 py-3 text-sm font-semibold">
                                {view === "active" && <button type="button" disabled={Boolean(pending)} onClick={() => openDialog(note)} className="text-purple hover:underline disabled:opacity-50">Edit</button>}
                                <button type="button" disabled={Boolean(pending)} className="text-muted hover:text-purple hover:underline disabled:opacity-50"
                                    onClick={() => changeNote(`/${note._id}/toggle-archive`, { method: "PATCH" }, view === "active" ? "Note archived." : "Note restored.")}>
                                    {view === "active" ? "Archive" : "Restore"}
                                </button>
                                <button type="button" disabled={Boolean(pending)} onClick={() => openDialog(note, "delete")} className="ml-auto text-muted hover:text-red-700 hover:underline disabled:opacity-50">Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center">
                    <h2 className="font-display text-3xl">{query.trim() ? "No matching notes" : view === "archived" ? "No archived notes" : "No notes yet"}</h2>
                    <p className="mt-2 text-muted">{query.trim() ? "Try a different search." : view === "archived" ? "Notes you archive will appear here." : "Create a note to get started."}</p>
                </div>
            )}

            <dialog ref={dialog} aria-labelledby="note-dialog-title" className="fixed m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-white p-6 text-ink shadow-xl backdrop:bg-ink/40 sm:p-8"
                onCancel={(event) => { if (pending) event.preventDefault(); }}>
                <form onSubmit={submitNote}>
                    <h2 id="note-dialog-title" className="font-display text-3xl">{dialogMode === "delete" ? "Delete note?" : dialogNote ? "Edit note" : "New note"}</h2>
                    {dialogMode === "delete" ? (
                        <p className="mt-3 text-muted">This will permanently remove the note.</p>
                    ) : (
                        <label className="mt-4 block text-sm font-semibold">
                            Note content
                            <textarea rows={6} value={content} onChange={(event) => setContent(event.target.value)} required
                                className="mt-2 block w-full resize-y rounded-xl border border-line bg-paper p-3 text-base font-normal" />
                        </label>
                    )}
                    {dialogError && <p role="alert" className="mt-3 text-sm text-red-700">{dialogError}</p>}
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" disabled={Boolean(pending)} onClick={() => dialog.current.close()} className="rounded-lg px-4 text-sm font-semibold text-muted hover:bg-paper disabled:opacity-50">Cancel</button>
                        <button type="submit" disabled={Boolean(pending)} className="button-primary disabled:opacity-50">
                            {pending ? "Working…" : dialogMode === "delete" ? "Delete note" : "Save note"}
                        </button>
                    </div>
                </form>
            </dialog>
        </section>
    );
}
