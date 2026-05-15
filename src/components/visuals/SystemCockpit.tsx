import type { CSSProperties } from 'react';
import { memo } from 'react';
import { MockWindow } from '../ui/MockWindow';

type SystemCockpitProps = {
  items: string[];
};

export const SystemCockpit = memo(function SystemCockpit({ items }: SystemCockpitProps) {
  return (
    <MockWindow title="System cockpit" className="system-cockpit">
      <div className="system-cockpit__grid">
        {items.map((item, index) => (
          <div className="cockpit-node" key={item} style={{ '--i': index } as CSSProperties}>
            <span>{item}</span>
            <strong>{index % 2 ? 'ready' : 'online'}</strong>
          </div>
        ))}
      </div>
      <div className="cockpit-graph" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </MockWindow>
  );
});
