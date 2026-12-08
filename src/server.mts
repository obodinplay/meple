import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import service from './service.mjs';

// Everything the app needs arrives through the service declaration —
// the typed database client included. No process.env anywhere.
const { db } = service.load();

function send(res: ServerResponse, status: number, body: string, type = 'text/html; charset=utf-8') {
  res.writeHead(status, { 'content-type': type });
  res.end(body);
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 1_000_000) reject(new Error('body too large'));
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  try {
    if (req.method === 'GET' && url.pathname === '/health') {
      send(res, 200, 'ok', 'text/plain; charset=utf-8');
      return;
    }

    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/notes')) {
      const notes = await db.client.orm.public.Note
        .select('id', 'title', 'body')
        .orderBy((n) => n.id.desc())
        .all();
      const items = notes
        .map((n) => `<li><strong>${escapeHtml(n.title)}</strong>: ${escapeHtml(n.body)}</li>`)
        .join('\n');
      send(
        res,
        200,
        `<!doctype html>
<html>
  <head><title>meple</title></head>
  <body>
    <h1>meple notes</h1>
    <p>${notes.length} note${notes.length === 1 ? '' : 's'}</p>
    <ul>
${items || '      <li>No notes yet.</li>'}
    </ul>
  </body>
</html>`,
      );
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/notes') {
      const notes = await db.client.orm.public.Note
        .select('id', 'title', 'body')
        .orderBy((n) => n.id.desc())
        .all();
      send(res, 200, JSON.stringify(notes), 'application/json; charset=utf-8');
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/notes') {
      const raw = await readBody(req);
      const parsed: unknown = JSON.parse(raw);
      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        typeof (parsed as { title?: unknown }).title !== 'string' ||
        typeof (parsed as { body?: unknown }).body !== 'string'
      ) {
        send(res, 400, '{"error":"expected JSON body with string title and body"}', 'application/json; charset=utf-8');
        return;
      }
      const { title, body } = parsed as { title: string; body: string };
      const note = await db.client.orm.public.Note.create({ title, body });
      send(res, 201, JSON.stringify(note), 'application/json; charset=utf-8');
      return;
    }

    send(res, 404, 'not found', 'text/plain; charset=utf-8');
  } catch (error) {
    send(res, 500, `error: ${error instanceof Error ? error.message : String(error)}`, 'text/plain; charset=utf-8');
  }
});

server.listen(service.port(), '0.0.0.0');
