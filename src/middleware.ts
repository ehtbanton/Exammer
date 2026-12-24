// Cantic Decoy: recognises something hunting for a way in, and answers it from the maze.
// A real visitor's request goes straight through. https://cantic.ai
export { middleware } from '@cantic/decoy/next';

export const config = {
  runtime: 'nodejs',
  matcher: ['/', '/((?!_next/static|_next/image).*)', '/_next/static/(.*\\.map)'],
};
