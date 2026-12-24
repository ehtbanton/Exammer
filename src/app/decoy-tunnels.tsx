// Cantic Decoy: ways into the maze, for whoever reads the source of a page. Nobody sees them. https://cantic.ai
import { tunnels } from '@cantic/decoy/next';

export async function Tunnels() {
  return <div hidden dangerouslySetInnerHTML={{ __html: await tunnels() }} />;
}
