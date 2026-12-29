import NotePreview from './NotePreview';

export default function Hero({ actionHref, actionLabel }) {
  return (
    <section className="page-width grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-24">
      <div>
        <h1 className="max-w-xl font-display text-[clamp(3rem,6vw,5.1rem)] leading-[0.99] tracking-[-0.065em]">
          A place for <span className="block text-purple">every thought.</span>
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          Keep class notes, meeting takeaways, and ideas for later in one personal workspace.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="button-primary" href={actionHref}>{actionLabel}</a>
          <a className="text-sm font-semibold underline underline-offset-4 hover:text-purple" href="#about">About WriteDown</a>
        </div>
      </div>
      <NotePreview />
    </section>
  );
}
