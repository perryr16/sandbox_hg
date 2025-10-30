'use client';
import { useState } from "react";
import { Accordion } from "./Accordion";
import { Button } from "./Button";
import BoltIcon from '@mui/icons-material/Bolt';
import ExtensionIcon from '@mui/icons-material/Extension';
import { chatWithClaude } from "../services/nfl";

interface AskClaudeProps {
  onResponse: (response: string, type: 'chat') => void;
  onLoadingChange?: (isLoading: boolean) => void;
}

export function AskClaude({ onResponse, onLoadingChange }: AskClaudeProps) {
  const [chatInput, setChatInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChat = async () => {
    if (!chatInput.trim()) return;

    setIsLoading(true);
    onLoadingChange?.(true);
    onResponse('', 'chat'); // Clear previous response

    try {
      await chatWithClaude(chatInput, (streamedText) => {
        // Update response as text streams in
        onResponse(streamedText, 'chat');
      });
      setChatInput('');
    } catch (error) {
      onResponse('Error: Failed to get response from Claude', 'chat');
    } finally {
      setIsLoading(false);
      onLoadingChange?.(false);
    }
  };

  const handleTestLoading = () => {
    setIsLoading(true);
    onLoadingChange?.(true);
    onResponse('', 'chat'); // Clear previous response

    setTimeout(() => {
      onResponse('This is a test response after 3 seconds!', 'chat');
      setIsLoading(false);
      onLoadingChange?.(false);
    }, 3000);
  };

  return (
      <div className="flex gap-2 items-center">
        <BoltIcon />
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleChat()}
          placeholder="Ask your boy Claude a question about the NFL..."
          disabled={isLoading}
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
        />

        <div className="w-40">
          <Button
            // label={''}
            label={isLoading ? "Thinking..." : "Ask Claude"}
            onClick={handleChat}
            // icon="/claude-face.png"
            disabled={isLoading || !chatInput.trim()}
          />
        </div>

      <div className="w-10" onClick={handleTestLoading}>
        <ExtensionIcon className="cursor-pointer text-gray-500" />
      </div>

      </div>
  );
}
