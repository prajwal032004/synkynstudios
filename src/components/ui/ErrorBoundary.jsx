'use client';

import { Component } from 'react';

/**
 * Lightweight error boundary used to wrap the decorative animation islands
 * (atmosphere canvas, hero engine, loader). If one of them throws at runtime,
 * the boundary swallows the error and renders `fallback` (default: nothing) so
 * a cosmetic failure can never take down the whole page. The core content
 * remains server-rendered and unaffected.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Keep a console breadcrumb in dev; never surface to the user.
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('[SynKyn] non-fatal island error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
