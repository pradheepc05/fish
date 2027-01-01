import { SIDE_WORDS } from '@/data/content';

export default function SideWords() {
  return (
    <div className="aside" aria-hidden="true">
      <i />
      <ul>{SIDE_WORDS.map((w) => <li key={w}>{w}</li>)}</ul>
    </div>
  );
}
