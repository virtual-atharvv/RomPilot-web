import {renderToString} from 'react-dom/server';
import App from './App';

export function renderRoute(route: string): string {
  return renderToString(<App initialPath={route} />);
}
