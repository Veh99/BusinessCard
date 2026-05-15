import { MockWindow } from '../ui/MockWindow';

export function IntegrationPipeline() {
  return (
    <MockWindow title="Integration pipeline" className="pipeline-mock">
      <div className="pipeline-row">
        <span>React</span>
        <i />
        <span>API</span>
        <i />
        <span>PostgreSQL</span>
      </div>
      <div className="pipeline-row">
        <span>Telegram</span>
        <i />
        <span>SMTP</span>
        <i />
        <span>Docker</span>
      </div>
    </MockWindow>
  );
}
