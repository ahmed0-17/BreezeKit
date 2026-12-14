import { Component } from 'react';
import { RefreshCw, TriangleAlert } from 'lucide-react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    if (typeof console !== 'undefined') console.error('UI error:', error);
  }

  render() {
    if (!this.state.error) return this.props.children;
    const chunkFailed = /Loading chunk|dynamically imported module|Failed to fetch/i.test(String(this.state.error?.message));
    return (
      <div role="alert" className="container-tool flex flex-col items-center py-24 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-warn-soft text-warn-ink">
          <TriangleAlert size={28} />
        </span>
        <h1 className="mt-5 text-2xl font-bold text-ink">Something went wrong</h1>
        <p className="mt-3 max-w-md text-ink-2">
          {chunkFailed
            ? 'A part of the page could not be loaded. Check your connection and reload.'
            : 'This page hit an unexpected problem. Your files were not uploaded anywhere. Reloading usually fixes it.'}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-7 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-hover"
        >
          <RefreshCw size={16} /> Reload page
        </button>
      </div>
    );
  }
}
