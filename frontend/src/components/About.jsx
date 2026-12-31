export default function About() {
  return (
    <section id="about" className="border-y border-line bg-white">
      <div className="page-width grid gap-5 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold text-purple">About WriteDown</p>
          <h2 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">From quick note to reference.</h2>
        </div>
        <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          Take a note during a lecture or meeting, then open it later to add details or turn it into a list of next steps. Your notes live in your own account.
        </p>
      </div>
    </section>
  );
}
