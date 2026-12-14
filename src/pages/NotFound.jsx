import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="container-tool flex flex-col items-center py-28 text-center">
      <Seo title="Page not found | BreezeKit" description="This page does not exist." path="/404" noindex />
      <p className="tabular font-display text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">This page does not exist</h1>
      <p className="mt-3 max-w-md text-ink-2">The link may be broken or the page may have moved. Head back home to pick a tool.</p>
      <Button as={Link} to="/" size="lg" className="mt-8">
        Back to home
      </Button>
    </section>
  );
}
