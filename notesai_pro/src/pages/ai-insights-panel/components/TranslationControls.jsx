import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { GoogleGenerativeAI } from '@google/generative-ai'; // Add this import

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; // Add this line

const TranslationControls = ({ noteContent, onTranslationComplete }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedContent, setTranslatedContent] = useState('');
  const [error, setError] = useState('');

  const languages = [
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'nl', name: 'Dutch', flag: '🇳🇱' }
  ];

  const translateContent = async () => {
  if (!noteContent || !selectedLanguage) {
    setError('Please select a language and ensure content is available');
    return;
  }

  if (noteContent?.trim()?.length < 10) {
    setError('Content is too short to translate');
    return;
  }

  setIsTranslating(true);
  setError('');

  try {
    const selectedLang = languages?.find(lang => lang?.code === selectedLanguage);

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
Translate the following text to ${selectedLang?.name} (${selectedLang?.code}). 
Preserve formatting and maintain the original tone and style.

Text:
"""${noteContent}"""

Return ONLY the translated text, nothing else.
`;

    const result = await model.generateContent(prompt);
    const translation =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      result?.response?.text ||
      '';

    setTranslatedContent(translation);
    onTranslationComplete && onTranslationComplete(translation, selectedLanguage);
  } catch (err) {
    setError('Translation failed. Please try again.');
  } finally {
    setIsTranslating(false);
  }
};
  const copyTranslation = () => {
    navigator.clipboard?.writeText(translatedContent);
  };

  const clearTranslation = () => {
    setTranslatedContent('');
    setSelectedLanguage('');
    setError('');
  };

  return (
    <div className="p-4 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Languages" size={16} className="text-accent" />
          <h3 className="font-medium text-foreground">Translation</h3>
        </div>
        {translatedContent && (
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            iconSize={14}
            onClick={clearTranslation}
          >
            Clear
          </Button>
        )}
      </div>
      {/* Language Selection */}
      <div className="mb-4">
        <label className="text-sm font-medium text-foreground mb-2 block">
          Select Target Language
        </label>
        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e?.target?.value)}
          className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          disabled={isTranslating}
        >
          <option value="">Choose a language...</option>
          {languages?.map((lang) => (
            <option key={lang?.code} value={lang?.code}>
              {lang?.flag} {lang?.name}
            </option>
          ))}
        </select>
      </div>
      {/* Translation Button */}
      <div className="mb-4">
        <Button
          variant="default"
          fullWidth
          iconName="Languages"
          iconPosition="left"
          iconSize={16}
          onClick={translateContent}
          loading={isTranslating}
          disabled={!selectedLanguage || !noteContent || noteContent?.trim()?.length < 10}
        >
          {isTranslating ? 'Translating...' : 'Translate Content'}
        </Button>
      </div>
      {/* Translation Result */}
      {translatedContent && (
        <div className="p-3 bg-card border border-border rounded-lg workspace-shadow mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-foreground">
                {languages?.find(lang => lang?.code === selectedLanguage)?.flag}
              </span>
              <span className="text-sm font-medium text-foreground">
                {languages?.find(lang => lang?.code === selectedLanguage)?.name}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              iconName="Copy"
              iconSize={14}
              onClick={copyTranslation}
            >
              Copy
            </Button>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {translatedContent}
          </p>
          <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
            <span className="text-xs text-muted-foreground">
              Translated {new Date()?.toLocaleTimeString()}
            </span>
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconSize={14}
              onClick={translateContent}
              loading={isTranslating}
            >
              Retranslate
            </Button>
          </div>
        </div>
      )}
      {/* Error Message */}
      {error && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-lg mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={14} className="text-error" />
            <span className="text-sm text-error">{error}</span>
          </div>
        </div>
      )}
      {/* Translation Options */}
      <div className="p-3 bg-muted/50 border border-border rounded-lg">
        <h4 className="font-medium text-foreground mb-3 flex items-center">
          <Icon name="Settings" size={16} className="mr-2 text-muted-foreground" />
          Translation Options
        </h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-sm text-foreground">Preserve formatting</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="rounded" />
            <span className="text-sm text-foreground">Include technical terms</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-sm text-foreground">Maintain tone and style</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="rounded" />
            <span className="text-sm text-foreground">Auto-detect source language</span>
          </label>
        </div>
      </div>
      {/* Empty State */}
      {!noteContent && (
        <div className="text-center py-6">
          <Icon name="Languages" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            Add content to your note to enable translation
          </p>
        </div>
      )}
    </div>
  );
};

export default TranslationControls;