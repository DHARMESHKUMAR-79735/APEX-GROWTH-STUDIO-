import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#211D25] text-[#F6F2F3] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#2B2531] border border-[#3A3242] p-8 text-center">
            <h1 className="font-display text-2xl font-bold tracking-[-0.02em]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-[#CBC2CB] leading-relaxed">
              We hit an unexpected issue while loading Kolvex Studio. Please reload
              the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-3 text-sm font-semibold rounded-lg bg-[#927E91] hover:bg-[#7E6B7D] text-[#F6F2F3] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
