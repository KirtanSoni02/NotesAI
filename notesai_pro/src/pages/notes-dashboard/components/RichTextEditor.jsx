import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RichTextEditor = ({ content = '', onChange, onSave, isEncrypted = false }) => {
  const editorRef = useRef(null);
  const [isToolbarVisible, setIsToolbarVisible] = useState(false);
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    fontSize: 'normal',
    textAlign: 'left'
  });
  const [wordCount, setWordCount] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (editorRef?.current && content !== editorRef?.current?.innerHTML) {
      editorRef.current.innerHTML = content;
      updateWordCount();
    }
  }, [content]);

  const updateWordCount = () => {
    if (editorRef?.current) {
      const text = editorRef?.current?.textContent || '';
      const words = text?.trim()?.split(/\s+/)?.filter(word => word?.length > 0);
      setWordCount(words?.length);
    }
  };

  const handleInput = () => {
    if (editorRef?.current) {
      const newContent = editorRef?.current?.innerHTML;
      onChange(newContent);
      updateWordCount();
      setHasChanges(true);
      updateActiveFormats();
    }
  };

  const handleKeyDown = (e) => {
    // Keyboard shortcuts
    if (e?.ctrlKey || e?.metaKey) {
      switch (e?.key) {
        case 'b':
          e?.preventDefault();
          execCommand('bold');
          break;
        case 'i':
          e?.preventDefault();
          execCommand('italic');
          break;
        case 'u':
          e?.preventDefault();
          execCommand('underline');
          break;
        case 's':
          e?.preventDefault();
          handleSave();
          break;
      }
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    updateActiveFormats();
    handleInput();
  };

  const updateActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      fontSize: getFontSize(),
      textAlign: getTextAlign()
    });
  };

  const getFontSize = () => {
    const size = document.queryCommandValue('fontSize');
    switch (size) {
      case '1': case'2':
        return 'small';
      case '4': case'5':
        return 'large';
      default:
        return 'normal';
    }
  };

  const getTextAlign = () => {
    const align = document.queryCommandValue('justifyLeft') ? 'left' :
                  document.queryCommandValue('justifyCenter') ? 'center' :
                  document.queryCommandValue('justifyRight') ? 'right' : 'left';
    return align;
  };

  const handleFontSize = (size) => {
    const sizeMap = {
      small: '2',
      normal: '3',
      large: '4'
    };
    execCommand('fontSize', sizeMap?.[size]);
  };

  const handleTextAlign = (align) => {
    switch (align) {
      case 'left': execCommand('justifyLeft');
        break;
      case 'center': execCommand('justifyCenter');
        break;
      case 'right': execCommand('justifyRight');
        break;
    }
  };

  const handleSave = () => {
    if (onSave && hasChanges) {
      onSave();
      setHasChanges(false);
    }
  };

  const handleFocus = () => {
    setIsToolbarVisible(true);
    updateActiveFormats();
  };

  const handleBlur = (e) => {
    // Keep toolbar visible if clicking on toolbar buttons
    if (!e?.relatedTarget || !e?.relatedTarget?.closest('.editor-toolbar')) {
      setTimeout(() => setIsToolbarVisible(false), 200);
    }
  };

  if (isEncrypted) {
    return (
      <div className="flex items-center justify-center h-96 bg-muted/30 border-2 border-dashed border-border rounded-lg">
        <div className="text-center">
          <Icon name="Lock" size={48} className="text-warning mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Encrypted Note</h3>
          <p className="text-muted-foreground">This note is password protected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Floating Toolbar */}
      {isToolbarVisible && (
        <div className="editor-toolbar fixed top-20 left-1/2 transform -translate-x-1/2 bg-popover border border-border rounded-lg shadow-modal z-50 p-2">
          <div className="flex items-center space-x-1">
            {/* Text Formatting */}
            <Button
              variant={activeFormats?.bold ? "default" : "ghost"}
              size="sm"
              iconName="Bold"
              iconSize={16}
              onClick={() => execCommand('bold')}
              className="w-8 h-8"
            />
            <Button
              variant={activeFormats?.italic ? "default" : "ghost"}
              size="sm"
              iconName="Italic"
              iconSize={16}
              onClick={() => execCommand('italic')}
              className="w-8 h-8"
            />
            <Button
              variant={activeFormats?.underline ? "default" : "ghost"}
              size="sm"
              iconName="Underline"
              iconSize={16}
              onClick={() => execCommand('underline')}
              className="w-8 h-8"
            />

            <div className="w-px h-6 bg-border mx-1" />

            {/* Font Size */}
            <div className="flex items-center space-x-1">
              <Button
                variant={activeFormats?.fontSize === 'small' ? "default" : "ghost"}
                size="sm"
                onClick={() => handleFontSize('small')}
                className="text-xs px-2 h-8"
              >
                S
              </Button>
              <Button
                variant={activeFormats?.fontSize === 'normal' ? "default" : "ghost"}
                size="sm"
                onClick={() => handleFontSize('normal')}
                className="text-sm px-2 h-8"
              >
                M
              </Button>
              <Button
                variant={activeFormats?.fontSize === 'large' ? "default" : "ghost"}
                size="sm"
                onClick={() => handleFontSize('large')}
                className="text-base px-2 h-8"
              >
                L
              </Button>
            </div>

            <div className="w-px h-6 bg-border mx-1" />

            {/* Text Alignment */}
            <Button
              variant={activeFormats?.textAlign === 'left' ? "default" : "ghost"}
              size="sm"
              iconName="AlignLeft"
              iconSize={16}
              onClick={() => handleTextAlign('left')}
              className="w-8 h-8"
            />
            <Button
              variant={activeFormats?.textAlign === 'center' ? "default" : "ghost"}
              size="sm"
              iconName="AlignCenter"
              iconSize={16}
              onClick={() => handleTextAlign('center')}
              className="w-8 h-8"
            />
            <Button
              variant={activeFormats?.textAlign === 'right' ? "default" : "ghost"}
              size="sm"
              iconName="AlignRight"
              iconSize={16}
              onClick={() => handleTextAlign('right')}
              className="w-8 h-8"
            />

            <div className="w-px h-6 bg-border mx-1" />

            {/* Save Button */}
            <Button
              variant={hasChanges ? "default" : "ghost"}
              size="sm"
              iconName="Save"
              iconSize={16}
              onClick={handleSave}
              disabled={!hasChanges}
              className="w-8 h-8"
            />
          </div>
        </div>
      )}
      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="min-h-96 p-6 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 text-foreground leading-relaxed"
        style={{ fontSize: '16px', lineHeight: '1.6' }}
        suppressContentEditableWarning={true}
        placeholder="Start writing your note..."
      />
      {/* Status Bar */}
      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>{wordCount} words</span>
          {hasChanges && (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
              <span>Unsaved changes</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span>Ctrl+B Bold</span>
          <span>•</span>
          <span>Ctrl+I Italic</span>
          <span>•</span>
          <span>Ctrl+S Save</span>
        </div>
      </div>
    </div>
  );
};

export default RichTextEditor;