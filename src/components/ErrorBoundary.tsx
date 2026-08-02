"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-[#fdf8f4] px-6 text-center">
          <p className="font-[family-name:var(--font-script)] text-3xl text-[var(--rose)]">
            oops — tiny glitch
          </p>
          <p className="max-w-sm text-sm text-[var(--ink-muted)]">
            Refresh once and it should be fine. Your surprise is still here.
          </p>
          <button
            type="button"
            className="rounded-full bg-[var(--rose)] px-6 py-3 text-sm font-semibold text-white"
            onClick={() => {
              this.setState({ error: null });
              window.location.reload();
            }}
          >
            Reload surprise
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
