import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/ui';

export default function NotFound() {
  return (
    <PageTransition>
      <section className="page py-32 text-center">
        <p className="label">404 · Off the map</p>
        <h1 className="display mt-6 text-6xl sm:text-7xl">This route isn’t on the <em className="text-olive">roadmap.</em></h1>
        <Link to="/" className="btn-ink mt-10">Back to base</Link>
      </section>
    </PageTransition>
  );
}
