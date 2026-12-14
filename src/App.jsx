import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { VARIANTS } from './data/variants';
import Layout from './components/layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const BackgroundRemoverPage = lazy(() => import('./pages/BackgroundRemoverPage'));
const CompressPage = lazy(() => import('./pages/CompressPage'));
const ResizePage = lazy(() => import('./pages/ResizePage'));
const ConvertPage = lazy(() => import('./pages/ConvertPage'));
const ImageToPdfPage = lazy(() => import('./pages/ImageToPdfPage'));
const CvReviewerPage = lazy(() => import('./pages/CvReviewerPage'));
const LinkedInReviewerPage = lazy(() => import('./pages/LinkedInReviewerPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <LoaderCircle size={28} className="animate-spin text-brand" />
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="background-remover" element={<BackgroundRemoverPage />} />
          <Route path="compress-image" element={<CompressPage />} />
          <Route path="resize-image" element={<ResizePage />} />
          <Route path="convert-image" element={<ConvertPage />} />
          <Route path="image-to-pdf" element={<ImageToPdfPage />} />
          <Route path="cv-reviewer" element={<CvReviewerPage />} />
          <Route path="linkedin-profile-reviewer" element={<LinkedInReviewerPage />} />
          {VARIANTS.map((v) => {
            const Page = v.kind === 'convert' ? ConvertPage : v.kind === 'pdf' ? ImageToPdfPage : CompressPage;
            return <Route key={v.key} path={v.key} element={<Page variant={v} />} />;
          })}
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<ArticlePage />} />
          <Route path="privacy" element={<LegalPage type="privacy" />} />
          <Route path="terms" element={<LegalPage type="terms" />} />
          <Route path="about" element={<LegalPage type="about" />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
