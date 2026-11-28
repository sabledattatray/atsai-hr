import { NextRequest, NextResponse } from 'next/server';

const AGENT_LINK_HEADER = [
  '</llms.txt>; rel="alternate"; type="text/plain"',
  '</homepage.md>; rel="alternate"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
].join(', ');

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = request.headers.get('accept') || '';

  // Serve Markdown when an agent explicitly requests text/markdown on the homepage
  if (pathname === '/' && accept.includes('text/markdown')) {
    const url = request.nextUrl.clone();
    url.pathname = '/homepage.md';
    const response = NextResponse.rewrite(url);
    response.headers.set('Vary', 'Accept');
    response.headers.set('Link', AGENT_LINK_HEADER);
    return response;
  }

  const response = NextResponse.next();
  if (pathname === '/') {
    response.headers.set('Vary', 'Accept');
    response.headers.set('Link', AGENT_LINK_HEADER);
  }
  return response;
}

export const config = {
  matcher: ['/'],
};
