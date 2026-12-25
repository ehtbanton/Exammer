// Cantic Maze: recognises something hunting for a way in, and answers it from the maze.
// A real visitor's request goes straight through. https://cantic.ai
import { mazeProxy } from '@cantic/maze/next';

export const middleware = mazeProxy({ site: 'cs_e1efdf1a942f15736aedbb44219fd5a3' });

export const config = {
  runtime: 'nodejs',
  matcher: ['/', '/((?!_next/static|_next/image).*)', '/_next/static/(.*\\.map)'],
};
