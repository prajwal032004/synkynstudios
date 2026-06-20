import { Shell } from '@/components/layout/Shell';
import { AlbumView } from '@/components/album/AlbumView';

export const metadata = {
  title: 'Reels Album | SynKyn Studios',
  description:
    'Explore our collection of high-fidelity renders, procedural generations, and fully simulated CGI spots.',
};

export default function AlbumPage() {
  return <AlbumView />;
}