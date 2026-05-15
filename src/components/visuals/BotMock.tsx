import { MockWindow } from '../ui/MockWindow';

export function BotMock() {
  return (
    <MockWindow title="Bot flow" className="bot-mock">
      <div className="bot-bubble">Новая заявка</div>
      <div className="bot-bubble is-out">Выберите время</div>
      <div className="bot-bubble">18:00, пятница</div>
      <div className="bot-status">sent via Telegram / WhatsApp / VK</div>
    </MockWindow>
  );
}
