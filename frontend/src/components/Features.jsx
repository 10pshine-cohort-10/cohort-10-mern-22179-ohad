const features = [
  {
    title: 'Write a note',
    description: 'Give your idea a title and save as much detail as you need.',
    icon: 'M12 20H5v-7L15 3l7 7-10 10ZM12 6l6 6',
  },
  {
    title: 'Edit and remove notes',
    description: 'Update a note as plans change, or delete it when you’re done.',
    icon: 'M6 7h12M9 7V4h6v3m2 0-1 13H8L7 7m3 3v6m4-6v6',
  },
  {
    title: 'Keep notes private',
    description: 'Sign in to see the notes you’ve saved in your own account.',
    icon: 'M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3m-4 4v2',
  },
];

export default function Features() {
  return (
    <section id="features" className="page-width py-14 sm:py-20">
      <h2 className="font-display text-4xl tracking-tight sm:text-5xl">What you can do</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {features.map(({ title, description, icon }) => (
          <li key={title} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <span className="grid size-10 place-items-center rounded-lg bg-lavender text-purple">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                <path d={icon} />
              </svg>
            </span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
