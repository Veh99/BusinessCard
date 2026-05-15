import { MockWindow } from '../ui/MockWindow';

export function AccessControlMock() {
  return (
    <MockWindow title="Access monitor" className="access-mock">
      <div className="access-radar">
        <span />
      </div>
      <div className="access-events">
        <span>door: open</span>
        <span className="is-alert">alert: zone 03</span>
        <span>operator: notified</span>
      </div>
    </MockWindow>
  );
}
