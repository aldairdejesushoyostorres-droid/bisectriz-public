import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { captureError } from './utils/errorReporting';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null, reference: null };
  }

  // eslint-disable-next-line no-unused-vars
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    const reference = globalThis.crypto?.randomUUID?.().replaceAll('-', '');
    this.setState({ error, errorInfo, reference });
    captureError(error, { boundary: 'root', component: errorInfo?.componentStack?.slice(0, 200) || 'unknown' }, reference);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null, reference: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl border border-slate-200 p-12 text-center">
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle size={40} className="text-rose-600" />
            </div>
            
            <h1 className="text-3xl font-black text-slate-900 mb-4">
              Oops! Something went wrong
            </h1>
            
            <p className="text-slate-600 mb-8">
              This page could not be displayed. You can try opening it again.
            </p>

            {import.meta.env.DEV && this.state.error && (
              <details className="mb-8 text-left bg-slate-100 p-4 rounded-xl">
                <summary className="font-bold text-slate-700 cursor-pointer mb-2">
                  Error Details (Development Only)
                </summary>
                <pre className="text-xs text-rose-600 overflow-auto">
                  {this.state.error.toString()}
                  {this.state.errorInfo && this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}

            <div className="flex gap-4 justify-center">
              <button
                onClick={this.handleReload}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-lg"
              >
                <RefreshCw size={20} />
                Reload App
              </button>
              
              <button
                onClick={this.handleReset}
                className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-all"
              >
                Try Again
              </button>
            </div>

            <p className="text-sm text-slate-400 mt-8">
              If this problem persists, please contact support.
              {this.state.reference && <span className="block">Referencia / Reference: <code>{this.state.reference}</code></span>}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;