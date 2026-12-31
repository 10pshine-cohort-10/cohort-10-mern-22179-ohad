import { useState } from 'react';

const sampleNotes = [
  {
    title: 'Project kickoff',
    category: 'Work',
    excerpt: 'What we agreed to build first.',
    body: 'Start with the simplest flow: write a note, save it, and open it again.',
    items: ['Sketch the initial layout', 'Build the note editor', 'Test the save flow'],
  },
  {
    title: 'Class notes',
    category: 'Study',
    excerpt: 'A recap from today’s lecture.',
    body: 'Write a short summary after each lecture so it is easier to review later.',
    items: ['Summarize the main concept', 'Save an example', 'Write down one question'],
  },
  {
    title: 'Weekend ideas',
    category: 'Personal',
    excerpt: 'Things to do when I have time.',
    body: 'Keep a few low-effort plans handy for a free afternoon.',
    items: ['Try a new café', 'Finish the book on my desk', 'Go for a morning walk'],
  },
];

export default function NotePreview() {
  const [selectedNote, setSelectedNote] = useState(sampleNotes[0]);

  return (
    <section id="demo" tabIndex={-1} aria-labelledby="demo-title" className="rounded-3xl bg-lavender p-3 sm:p-5">
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <h2 id="demo-title" className="text-sm font-semibold">Notes workspace</h2>
          <span className="rounded-md bg-paper px-2 py-1 text-xs font-medium text-muted">Sample notes</span>
        </div>
        <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-line bg-paper/70 p-2.5 sm:border-r sm:border-b-0" role="group" aria-label="Choose a sample note">
            {sampleNotes.map((note) => (
              <button
                key={note.title}
                type="button"
                aria-pressed={selectedNote === note}
                onClick={() => setSelectedNote(note)}
                className="mb-0.5 block w-full rounded-lg px-3 py-2.5 text-left hover:bg-lavender/50 aria-pressed:bg-lavender"
              >
                <span className="block text-sm font-semibold">{note.title}</span>
                <span className="hidden text-xs leading-relaxed text-muted sm:block">{note.excerpt}</span>
              </button>
            ))}
          </div>
          <article aria-live="polite" className="min-h-66 p-5 sm:p-6">
            <span className="text-xs font-semibold text-purple">{selectedNote.category}</span>
            <h3 className="mt-2 font-display text-[1.7rem] leading-tight tracking-tight">{selectedNote.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{selectedNote.body}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm marker:text-purple">
              {selectedNote.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
