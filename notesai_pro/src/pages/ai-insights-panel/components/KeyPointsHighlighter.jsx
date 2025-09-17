import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { GoogleGenerativeAI } from '@google/generative-ai'; // <-- Add this

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const KeyPointsHighlighter = ({ noteContent, onKeyPointsExtracted }) => {
  const [keyPoints, setKeyPoints] = useState([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [selectedPoints, setSelectedPoints] = useState(new Set());

  // Mock key points extraction
  const extractKeyPoints = async () => {
    if (!noteContent || noteContent?.trim()?.length < 50) {
      setKeyPoints([]);
      return;
    }

    setIsExtracting(true);

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `
You are an assistant that extracts key points from text. 
Analyze the following note and return a JSON array of key points. 
Each key point should have: 
- id (number), 
- text (string), 
- importance ("high", "medium", or "low"), 
- category (string), 
- position (object with start and end, both numbers), 
- confidence (number between 0 and 1).

Text:
"""${noteContent}"""
Return ONLY the JSON array.
`;

      const result = await model.generateContent(prompt);
      let keyPointsArr = [];
      const text = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || result?.response?.text || '';
      try {
        const jsonStart = text.indexOf('[');
        const jsonEnd = text.lastIndexOf(']');
        if (jsonStart !== -1 && jsonEnd !== -1) {
          const jsonString = text.substring(jsonStart, jsonEnd + 1);
          keyPointsArr = JSON.parse(jsonString);
        }
      } catch (e) {
        keyPointsArr = [];
      }
      setKeyPoints(Array.isArray(keyPointsArr) ? keyPointsArr : []);
      onKeyPointsExtracted && onKeyPointsExtracted(keyPointsArr);
    } catch (error) {
      setKeyPoints([]);
    } finally {
      setIsExtracting(false);
    }
  };

  useEffect(() => {
    if (noteContent && noteContent?.trim()?.length > 50) {
      const debounceTimer = setTimeout(extractKeyPoints, 1500);
      return () => clearTimeout(debounceTimer);
    }
  }, [noteContent]);

  const togglePointSelection = (pointId) => {
    const newSelected = new Set(selectedPoints);
    if (newSelected?.has(pointId)) {
      newSelected?.delete(pointId);
    } else {
      newSelected?.add(pointId);
    }
    setSelectedPoints(newSelected);
  };

  const selectAllPoints = () => {
    setSelectedPoints(new Set(keyPoints.map(point => point.id)));
  };

  const clearSelection = () => {
    setSelectedPoints(new Set());
  };

  const exportSelectedPoints = () => {
    const selected = keyPoints?.filter(point => selectedPoints?.has(point?.id));
    const exportText = selected?.map(point => `• ${point?.text}`)?.join('\n');
    navigator.clipboard?.writeText(exportText);
  };

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getImportanceIcon = (importance) => {
    switch (importance) {
      case 'high': return 'AlertCircle';
      case 'medium': return 'AlertTriangle';
      case 'low': return 'Info';
      default: return 'Circle';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'planning': return 'Calendar';
      case 'technology': return 'Cpu';
      case 'process': return 'Workflow';
      case 'metrics': return 'BarChart3';
      case 'resources': return 'DollarSign';
      default: return 'Hash';
    }
  };

  return (
    <div className="p-4 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Key" size={16} className="text-accent" />
          <h3 className="font-medium text-foreground">Key Points</h3>
        </div>
        <div className="flex space-x-2">
          {keyPoints?.length > 0 && (
            <>
              <Button
                variant="ghost"
                size="sm"
                iconName="CheckSquare"
                iconSize={14}
                onClick={selectAllPoints}
              >
                Select All
              </Button>
              {selectedPoints?.size > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Copy"
                  iconSize={14}
                  onClick={exportSelectedPoints}
                >
                  Export
                </Button>
              )}
            </>
          )}
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconSize={14}
            onClick={extractKeyPoints}
            loading={isExtracting}
          >
            Extract
          </Button>
        </div>
      </div>
      {keyPoints?.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {keyPoints?.length} key points found
            </span>
            {selectedPoints?.size > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-muted-foreground">
                  {selectedPoints?.size} selected
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={12}
                  onClick={clearSelection}
                >
                  Clear
                </Button>
              </div>
            )}
          </div>

          {keyPoints?.map((point) => (
            <div
              key={point?.id}
              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedPoints?.has(point?.id)
                  ? 'bg-primary/10 border-primary' :'bg-card border-border hover:bg-muted'
              }`}
              onClick={() => togglePointSelection(point?.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon
                    name={getCategoryIcon(point?.category)}
                    size={14}
                    className="text-muted-foreground"
                  />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {point?.category}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon
                    name={getImportanceIcon(point?.importance)}
                    size={12}
                    className={getImportanceColor(point?.importance)}
                  />
                  <span className="text-xs text-muted-foreground font-mono">
                    {Math.round(point?.confidence * 100)}%
                  </span>
                  {selectedPoints?.has(point?.id) && (
                    <Icon name="Check" size={14} className="text-primary" />
                  )}
                </div>
              </div>

              <p className="text-sm text-foreground leading-relaxed">
                {point?.text}
              </p>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-medium ${getImportanceColor(point?.importance)}`}>
                    {point?.importance?.toUpperCase()}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ExternalLink"
                  iconSize={12}
                  onClick={(e) => {
                    e?.stopPropagation();
                    // Simulate highlighting in editor
                    console.log('Highlight text at position:', point?.position);
                  }}
                >
                  Highlight
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {isExtracting && (
        <div className="text-center py-6">
          <Icon name="Loader2" size={24} className="text-accent animate-spin mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Extracting key points...</p>
        </div>
      )}
      {!isExtracting && keyPoints?.length === 0 && noteContent && noteContent?.trim()?.length > 50 && (
        <div className="text-center py-6">
          <Icon name="Key" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            No key points found in this content
          </p>
        </div>
      )}
      {(!noteContent || noteContent?.trim()?.length < 50) && (
        <div className="text-center py-6">
          <Icon name="Key" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            Add more content to extract key points
          </p>
        </div>
      )}
    </div>
  );
};

export default KeyPointsHighlighter;