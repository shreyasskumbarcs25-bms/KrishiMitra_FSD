import ChatInterface from '../components/ChatInterface';
import RecentActivity from '../components/RecentActivity';

export default function AIAssistant() {
  return (
    <main className="page ai-page" aria-label="AI Assistant">
      <h1>AI Farming Assistant</h1>
      <div className="two-col">
        <ChatInterface />
        <aside className="side-box" aria-label="Example questions">
          <h3>Example Questions</h3>
          <ul>
            <li>How often should I water tomatoes?</li>
            <li>What are common tomato pests?</li>
            <li>How can I improve soil health?</li>
            <li>Best irrigation schedule for winter?</li>
          </ul>
          <div className="disclaimer">
            <strong>Demo Only:</strong> Responses are pre-programmed. Real AI service is not connected.
          </div>
        </aside>
      </div>
    </main>
  );
}
