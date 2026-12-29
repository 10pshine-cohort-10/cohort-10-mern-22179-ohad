export default function CallToAction({ actionHref, actionLabel }) {
  const isDemo = actionHref === '#demo';

  return (
    <section className="page-width pb-14 sm:pb-18">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-lavender px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
          {isDemo ? 'Take a look inside.' : 'Start with your first note.'}
        </h2>
        <a href={actionHref} className="button-primary shrink-0">{actionLabel}</a>
      </div>
    </section>
  );
}
