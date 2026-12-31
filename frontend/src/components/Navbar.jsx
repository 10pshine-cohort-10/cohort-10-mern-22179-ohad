import Brand from './Brand';

export default function Navbar({ loginHref, actionHref, actionLabel }) {
  return (
    <header id="top" className="border-b border-line">
      <nav aria-label="Main navigation" className="page-width flex min-h-19 flex-wrap items-center justify-between gap-x-5 gap-y-3 py-3">
        <Brand />
        <div className="order-last flex w-full gap-6 text-sm font-medium text-muted sm:order-none sm:w-auto">
          <a className="hover:text-purple hover:underline" href="#about">About</a>
          <a className="hover:text-purple hover:underline" href="#features">Features</a>
        </div>
        <div className="flex items-center gap-4">
          {loginHref && <a href={loginHref} className="text-sm font-semibold hover:underline">Log in</a>}
          <a className="button-primary" href={actionHref}>{actionLabel}</a>
        </div>
      </nav>
    </header>
  );
}
