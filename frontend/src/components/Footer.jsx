import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-width flex flex-wrap items-center justify-between gap-4 py-5">
        <Brand />
        <a href="#top" className="text-sm font-medium text-muted hover:text-purple hover:underline">Back to top</a>
      </div>
    </footer>
  );
}
