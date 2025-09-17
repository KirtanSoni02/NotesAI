import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY
;
const SummarySection = ({ noteContent, onSummaryGenerated }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');

  // Mock summary generation
  const generateSummary = async () => {
    if (!noteContent || noteContent?.trim()?.length < 50) {
      setError('Note content is too short to generate a meaningful summary');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `Summarize the following note in 2-3 sentences:\n\n${noteContent}`;

      const result = await model.generateContent(prompt);
      const geminiSummary = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text 
        || result?.response?.text 
        || "No summary generated.";

      setSummary(geminiSummary);
      onSummaryGenerated && onSummaryGenerated(geminiSummary);
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copySummary = () => {
    navigator.clipboard?.writeText(summary);
  };

  return (
    <div className="p-4 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="FileText" size={16} className="text-primary" />
          <h3 className="font-medium text-foreground">AI Summary</h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Sparkles"
          iconSize={14}
          onClick={generateSummary}
          loading={isGenerating}
          disabled={!noteContent || noteContent?.trim()?.length < 10}
        >
          Generate
        </Button>
      </div>
      {summary && (
        <div className="p-3 bg-card border border-border rounded-lg workspace-shadow mb-3">
          <p className="text-sm text-foreground leading-relaxed mb-3">
            {summary}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Generated {new Date()?.toLocaleTimeString()}
            </span>
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Copy"
                iconSize={14}
                onClick={copySummary}
              >
                Copy
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                iconSize={14}
                onClick={generateSummary}
                loading={isGenerating}
              >
                Regenerate
              </Button>
            </div>
          </div>
        </div>
      )}
      {error && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={14} className="text-error" />
            <span className="text-sm text-error">{error}</span>
          </div>
        </div>
      )}
      {!summary && !error && (
        <div className="text-center py-6">
          <Icon name="FileText" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            Click "Generate" to create an AI summary of your note
          </p>
        </div>
      )}
    </div>
  );
};

export default SummarySection;