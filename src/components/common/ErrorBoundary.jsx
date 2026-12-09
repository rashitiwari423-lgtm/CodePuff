import React from 'react';
import { TinyBunnyIcon } from './GameIcon';

/**
 * Lightweight WonderPuff React Error Boundary.
 * Prevents completely blank white screens if an unexpected runtime error occurs.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error, info) {
    console.error('WonderPuff ErrorBoundary caught error:', error, info);
  }

  handleGoHome = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen w-full items-center justify-center bg-[#F7ECFC] px-4 py-8 text-[#45315D]">
          <div className="flex w-full max-w-[420px] flex-col items-center rounded-[2rem] border-3 border-[#E6D6FB] bg-[#FFFDF9] p-6 text-center shadow-[0_18px_40px_-10px_rgba(69,49,93,0.22)]">
            <TinyBunnyIcon className="h-14 w-14" />
            <h1 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
              Something went wrong 😕
            </h1>
            <p className="mt-2 text-sm font-semibold text-[#684E89]">
              Pip bumped into an unexpected hiccup. Let&apos;s hop back to Puffland!
            </p>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border-2 border-[#C83D80] bg-gradient-to-b from-[#FF78BA] to-[#EC549D] px-7 py-2.5 font-[var(--font-display)] text-base font-bold text-white shadow-[0_10px_22px_-6px_rgba(236,84,157,0.55)] transition-transform active:scale-95"
            >
              Go Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
