import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { ROUTES } from './routes';

export { ROUTES };

async function streamToString(stream) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let out = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value, { stream: true });
  }
  return out + decoder.decode();
}

export async function render(url) {
  const { prelude } = await prerender(
    <ThemeProvider>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </ThemeProvider>
  );
  return streamToString(prelude);
}
