import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GrammarSuggestions = ({ noteContent, onTextCorrected }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [appliedSuggestions, setAppliedSuggestions] = useState(new Set());

  // Mock grammar analysis
  const analyzeGrammar = async () => {
    if (!noteContent || noteContent?.trim()?.length < 10) {
      setSuggestions([]);
      return;
    }

    setIsAnalyzing(true);

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `
You are a grammar and style assistant. 
Analyze the following text and return a JSON array of suggestions. 
Each suggestion should have: 
- id (number), 
- type ("grammar", "style", or "clarity"), 
- original (string), 
- suggestion (string), 
- context (string), 
- confidence (number between 0 and 1), 
- explanation (string).

Text:
"""${noteContent}"""
Return ONLY the JSON array.
`;

      const result = await model.generateContent(prompt);
      // Try to extract JSON from the response
      let suggestionsArr = [];
      const text = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || result?.response?.text || '';
      try {
        // Find the first [ and last ] to extract the array
        const jsonStart = text.indexOf('[');
        const jsonEnd = text.lastIndexOf(']');
        if (jsonStart !== -1 && jsonEnd !== -1) {
          const jsonString = text.substring(jsonStart, jsonEnd + 1);
          suggestionsArr = JSON.parse(jsonString);
        }
      } catch (e) {
        suggestionsArr = [];
      }
      setSuggestions(Array.isArray(suggestionsArr) ? suggestionsArr : []);
    } catch (error) {
      setSuggestions([]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (noteContent && noteContent?.trim()?.length > 10) {
      const debounceTimer = setTimeout(analyzeGrammar, 1000);
      return () => clearTimeout(debounceTimer);
    }
  }, [noteContent]);

  const applySuggestion = (suggestion) => {
    const newAppliedSuggestions = new Set([...appliedSuggestions, suggestion.id]);
    setAppliedSuggestions(newAppliedSuggestions);
    
    // Simulate text correction
    onTextCorrected && onTextCorrected(suggestion);
  };

  const dismissSuggestion = (suggestionId) => {
    setSuggestions(prev => prev?.filter(s => s?.id !== suggestionId));
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'grammar': return 'CheckCircle';
      case 'style': return 'Edit3';
      case 'clarity': return 'Eye';
      default: return 'AlertCircle';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'grammar': return 'text-success';
      case 'style': return 'text-primary';
      case 'clarity': return 'text-accent';
      default: return 'text-warning';
    }
  };

  return (
    <div className="p-4 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="CheckCircle" size={16} className="text-success" />
          <h3 className="font-medium text-foreground">Grammar & Style</h3>
        </div>
        <div className="flex items-center space-x-2">
          {suggestions?.length > 0 && (
            <span className="text-xs text-muted-foreground">
              {suggestions?.length} issues found
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconSize={14}
            onClick={analyzeGrammar}
            loading={isAnalyzing}
          >
            Recheck
          </Button>
        </div>
      </div>
      {suggestions?.length > 0 && (
        <div className="space-y-3">
          {suggestions?.map((suggestion) => (
            <div
              key={suggestion?.id}
              className="p-3 bg-card border border-border rounded-lg workspace-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon
                    name={getTypeIcon(suggestion?.type)}
                    size={14}
                    className={getTypeColor(suggestion?.type)}
                  />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {suggestion?.type}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {Math.round(suggestion?.confidence * 100)}%
                </span>
              </div>

              <div className="mb-3">
                <p className="text-sm text-muted-foreground mb-1">
                  "{suggestion?.context}"
                </p>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-error line-through">{suggestion?.original}</span>
                  <Icon name="ArrowRight" size={12} className="text-muted-foreground" />
                  <span className="text-success font-medium">{suggestion?.suggestion}</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-3">
                {suggestion?.explanation}
              </p>

              <div className="flex items-center justify-end space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={14}
                  onClick={() => dismissSuggestion(suggestion?.id)}
                >
                  Dismiss
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Check"
                  iconSize={14}
                  onClick={() => applySuggestion(suggestion)}
                  disabled={appliedSuggestions?.has(suggestion?.id)}
                >
                  {appliedSuggestions?.has(suggestion?.id) ? 'Applied' : 'Apply'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {isAnalyzing && (
        <div className="text-center py-6">
          <Icon name="Loader2" size={24} className="text-success animate-spin mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Analyzing grammar and style...</p>
        </div>
      )}
      {!isAnalyzing && suggestions?.length === 0 && noteContent && noteContent?.trim()?.length > 10 && (
        <div className="text-center py-6">
          <Icon name="CheckCircle" size={32} className="text-success mx-auto mb-2" />
          <p className="text-sm text-foreground font-medium mb-1">Great writing!</p>
          <p className="text-sm text-muted-foreground">
            No grammar or style issues detected
          </p>
        </div>
      )}
      {(!noteContent || noteContent?.trim()?.length < 10) && (
        <div className="text-center py-6">
          <Icon name="Edit3" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            Start writing to get grammar suggestions
          </p>
        </div>
      )}
    </div>
  );
};

export default GrammarSuggestions;