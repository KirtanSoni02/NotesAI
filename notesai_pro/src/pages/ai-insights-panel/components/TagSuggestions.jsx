import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { GoogleGenerativeAI } from '@google/generative-ai'; // Add this import

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 
const TagSuggestions = ({ noteContent, existingTags = [], onTagsApplied }) => {
  const [suggestedTags, setSuggestedTags] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [appliedTags, setAppliedTags] = useState(new Set(existingTags));

  // Mock tag generation based on content
  const generateTags = async () => {
  if (!noteContent || noteContent?.trim()?.length < 20) {
    setSuggestedTags([]);
    return;
  }

  setIsGenerating(true);

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
You are an assistant that generates relevant tags for notes. 
Analyze the following note and return a JSON array of tag suggestions. 
Each suggestion should have: 
- tag (string), 
- confidence (number between 0 and 1), 
- reason (string, short explanation for the tag).

Text:
"""${noteContent}"""
Return ONLY the JSON array.
`;

    const result = await model.generateContent(prompt);
    let tagsArr = [];
    const text = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || result?.response?.text || '';
    try {
      const jsonStart = text.indexOf('[');
      const jsonEnd = text.lastIndexOf(']');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        const jsonString = text.substring(jsonStart, jsonEnd + 1);
        tagsArr = JSON.parse(jsonString);
      }
    } catch (e) {
      tagsArr = [];
    }
    // Filter out existing tags
    const filteredTags = tagsArr?.filter(item => !existingTags?.includes(item?.tag));
    setSuggestedTags(filteredTags?.slice(0, 5));
  } catch (error) {
    setSuggestedTags([]);
  } finally {
    setIsGenerating(false);
  }
};


  useEffect(() => {
    if (noteContent && noteContent?.trim()?.length > 20) {
      generateTags();
    }
  }, [noteContent]);

  const applyTag = (tag) => {
    const newAppliedTags = new Set([...appliedTags, tag]);
    setAppliedTags(newAppliedTags);
    onTagsApplied && onTagsApplied(Array.from(newAppliedTags));
  };

  const removeTag = (tag) => {
    const newAppliedTags = new Set(appliedTags);
    newAppliedTags?.delete(tag);
    setAppliedTags(newAppliedTags);
    onTagsApplied && onTagsApplied(Array.from(newAppliedTags));
  };

  const applyAllTags = () => {
    const allTags = new Set([...appliedTags, ...suggestedTags.map(item => item.tag)]);
    setAppliedTags(allTags);
    onTagsApplied && onTagsApplied(Array.from(allTags));
  };

  return (
    <div className="p-4 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Tag" size={16} className="text-accent" />
          <h3 className="font-medium text-foreground">Suggested Tags</h3>
        </div>
        <div className="flex space-x-2">
          {suggestedTags?.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              iconName="Plus"
              iconSize={14}
              onClick={applyAllTags}
            >
              Apply All
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconSize={14}
            onClick={generateTags}
            loading={isGenerating}
          >
            Refresh
          </Button>
        </div>
      </div>
      {/* Applied Tags */}
      {appliedTags?.size > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-foreground mb-2">Applied Tags</h4>
          <div className="flex flex-wrap gap-2">
            {Array.from(appliedTags)?.map((tag) => (
              <div
                key={tag}
                className="flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm"
              >
                <Icon name="Tag" size={12} />
                <span>{tag}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  iconName="X"
                  iconSize={12}
                  onClick={() => removeTag(tag)}
                  className="w-4 h-4 hover:bg-primary/20"
                />
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Suggested Tags */}
      {suggestedTags?.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Suggestions</h4>
          {suggestedTags?.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
            >
              <div className="flex items-center space-x-2">
                <Icon name="Tag" size={14} className="text-muted-foreground" />
                <div>
                  <span className="text-sm font-medium text-foreground">{item?.tag}</span>
                  <p className="text-xs text-muted-foreground">{item?.reason}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground font-mono">
                  {Math.round(item?.confidence * 100)}%
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Plus"
                  iconSize={14}
                  onClick={() => applyTag(item?.tag)}
                  disabled={appliedTags?.has(item?.tag)}
                >
                  {appliedTags?.has(item?.tag) ? 'Applied' : 'Apply'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {isGenerating && (
        <div className="text-center py-6">
          <Icon name="Loader2" size={24} className="text-accent animate-spin mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Analyzing content for tags...</p>
        </div>
      )}
      {!isGenerating && suggestedTags?.length === 0 && noteContent && noteContent?.trim()?.length > 20 && (
        <div className="text-center py-6">
          <Icon name="Tag" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            No tag suggestions available for this content
          </p>
        </div>
      )}
      {(!noteContent || noteContent?.trim()?.length < 20) && (
        <div className="text-center py-6">
          <Icon name="Tag" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            Add more content to get tag suggestions
          </p>
        </div>
      )}
    </div>
  );
};

export default TagSuggestions;