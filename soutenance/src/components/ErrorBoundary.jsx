import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Mettez à jour l'état pour que le prochain rendu affiche l'UI de repli.
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Vous pouvez aussi loguer l'erreur dans un service externe ici
    console.error('Erreur capturée par ErrorBoundary:', error, errorInfo);
    // On peut aussi stocker l'erreur pour l'afficher
    this.setState({ error: error, errorInfo: errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  }

  render() {
    if (this.state.hasError) {
      // Vous pouvez afficher n'importe quelle UI de repli.
      return (
        <div>
          <h1>Une erreur est survenue.</h1>
          <p>Veuillez réactualiser la page ou contacter le support.</p>
          <button type="button" onClick={this.handleReset}>Réessayer</button>
          {/* Optionnel: afficher les détails de l'erreur en développement */}
          {process.env.NODE_ENV === 'development' && (
            <details style={{ whiteSpace: 'pre-wrap', marginTop: '1rem' }}>
              {this.state.error && this.state.error.toString()}
              <br />
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </details>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
