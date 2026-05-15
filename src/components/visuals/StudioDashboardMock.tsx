import { MockWindow } from '../ui/MockWindow';

export function StudioDashboardMock() {
  return (
    <MockWindow title="Studio schedule" className="studio-mock">
      <div className="studio-mock__calendar">
        <span>Mon</span>
        <span className="is-active">18:00</span>
        <span>Wed</span>
        <span>20:00</span>
      </div>
      <div className="studio-mock__pass">
        <strong>Абонемент</strong>
        <span>8 / 12 занятий</span>
      </div>
    </MockWindow>
  );
}
