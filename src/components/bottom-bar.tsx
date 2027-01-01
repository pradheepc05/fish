import { Icon } from './icons';
import { BOTTOM_NOTE, FEATURES } from '@/data/content';

interface BottomBarProps {
  onOpenFreshCatch?: () => void;
}

export default function BottomBar({ onOpenFreshCatch }: BottomBarProps) {
  return (
    <div className="foot">
      <div className="chapters" aria-label="Service guarantees">
        {FEATURES.map((feature) => (
          <div className="feature" key={feature.label}>
            <Icon name={feature.icon} />
            <span>{feature.label}</span>
          </div>
        ))}
      </div>
      <div className="next">
        <small>{BOTTOM_NOTE.label}<span className="sep" /><b>{BOTTOM_NOTE.value}</b></small>
        <a
          className="circle"
          href={BOTTOM_NOTE.href}
          aria-label={BOTTOM_NOTE.linkLabel}
          onClick={(event) => {
            if (onOpenFreshCatch) {
              event.preventDefault();
              onOpenFreshCatch();
            }
          }}
        >
          <Icon name="arrowUpRight" />
        </a>
      </div>
    </div>
  );
}
