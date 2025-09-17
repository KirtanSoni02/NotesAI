import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import PasswordStrengthIndicator from './components/PasswordStrengthIndicator';
import SecurityLevelSelector from './components/SecurityLevelSelector';
import BackupOptionsSelector from './components/BackupOptionsSelector';
import EncryptionInfoPanel from './components/EncryptionInfoPanel';

const NoteEncryptionSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get note data from navigation state
  const noteData = location?.state?.note || {
    id: 'note-1',
    title: 'Untitled Note',
    content: 'Sample note content for encryption...'
  };

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
    securityLevel: 'standard',
    backupOptions: {
      cloudBackup: true,
      localBackup: false,
      recoveryKey: true
    }
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    // Auto-hide toast after 3 seconds
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const validateForm = () => {
    const newErrors = {};

    // Password validation
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])/?.test(formData?.password)) {
      newErrors.password = 'Password must contain lowercase letters';
    } else if (!/(?=.*[A-Z])/?.test(formData?.password)) {
      newErrors.password = 'Password must contain uppercase letters';
    } else if (!/(?=.*\d)/?.test(formData?.password)) {
      newErrors.password = 'Password must contain numbers';
    } else if (!/(?=.*[!@#$%^&*(),.?":{}|<>])/?.test(formData?.password)) {
      newErrors.password = 'Password must contain special characters';
    }

    // Confirm password validation
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear specific error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleBackupOptionsChange = (options) => {
    setFormData(prev => ({
      ...prev,
      backupOptions: options
    }));
  };

  const handleEncryptNote = async () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate encryption process
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate AES encryption (in real app, use Web Crypto API)
      const encryptedData = {
        noteId: noteData?.id,
        title: noteData?.title,
        encryptedContent: btoa(JSON.stringify({
          content: noteData?.content,
          timestamp: new Date()?.toISOString(),
          securityLevel: formData?.securityLevel
        })),
        isEncrypted: true,
        securityLevel: formData?.securityLevel,
        backupOptions: formData?.backupOptions,
        createdAt: new Date()?.toISOString()
      };

      // Store encrypted note in localStorage
      const existingNotes = JSON.parse(localStorage.getItem('notesAI_notes') || '[]');
      const updatedNotes = existingNotes?.map(note => 
        note?.id === noteData?.id 
          ? { ...note, ...encryptedData }
          : note
      );
      
      if (!existingNotes?.find(note => note?.id === noteData?.id)) {
        updatedNotes?.push(encryptedData);
      }

      localStorage.setItem('notesAI_notes', JSON.stringify(updatedNotes));

      // Show success toast
      setShowToast(true);

      // Navigate back to dashboard after short delay
      setTimeout(() => {
        navigate('/notes-dashboard', { 
          state: { 
            message: `Note "${noteData?.title}" has been encrypted successfully`,
            type: 'success'
          }
        });
      }, 1500);

    } catch (error) {
      setErrors({ general: 'Failed to encrypt note. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    navigate('/notes-dashboard');
  };

  const isFormValid = formData?.password && 
                     formData?.confirmPassword && 
                     formData?.password === formData?.confirmPassword &&
                     formData?.password?.length >= 8 &&
                     Object.keys(errors)?.length === 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-success text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2">
          <Icon name="CheckCircle" size={20} />
          <span>Note encrypted successfully!</span>
        </div>
      )}
      {/* Modal Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 p-4">
        <div className="bg-popover border border-border rounded-lg modal-shadow w-full max-w-4xl max-h-[90vh] overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-lg">
                <Icon name="Lock" size={24} className="text-warning" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  Encrypt Note
                </h1>
                <p className="text-sm text-muted-foreground">
                  Secure "{noteData?.title}" with password protection
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              iconName="X"
              iconSize={20}
              onClick={handleCancel}
              disabled={isProcessing}
            />
          </div>

          {/* Content */}
          <div className="flex overflow-hidden" style={{ height: 'calc(90vh - 140px)' }}>
            
            {/* Main Form Section */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-6 max-w-md">
                
                {/* Note Reference */}
                <div className="p-4 bg-muted/30 border border-border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="FileText" size={16} className="text-primary" />
                    <span className="font-medium text-foreground">Note to Encrypt</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {noteData?.title}
                  </p>
                </div>

                {/* Password Fields */}
                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      type={showPasswords ? 'text' : 'password'}
                      label="Master Password"
                      placeholder="Enter a strong password"
                      value={formData?.password}
                      onChange={(e) => handleInputChange('password', e?.target?.value)}
                      error={errors?.password}
                      required
                      disabled={isProcessing}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      iconName={showPasswords ? 'EyeOff' : 'Eye'}
                      iconSize={16}
                      onClick={() => setShowPasswords(!showPasswords)}
                      className="absolute right-2 top-8"
                      disabled={isProcessing}
                    />
                  </div>

                  <Input
                    type={showPasswords ? 'text' : 'password'}
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    value={formData?.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
                    error={errors?.confirmPassword}
                    required
                    disabled={isProcessing}
                  />
                </div>

                {/* Password Strength */}
                <PasswordStrengthIndicator password={formData?.password} />

                {/* Security Level */}
                <SecurityLevelSelector
                  selectedLevel={formData?.securityLevel}
                  onLevelChange={(level) => handleInputChange('securityLevel', level)}
                />

                {/* Backup Options */}
                <BackupOptionsSelector
                  options={formData?.backupOptions}
                  onOptionsChange={handleBackupOptionsChange}
                />

                {/* Error Message */}
                {errors?.general && (
                  <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon name="AlertCircle" size={16} className="text-error" />
                      <span className="text-sm text-error">{errors?.general}</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col space-y-3 pt-4">
                  <Button
                    variant="default"
                    fullWidth
                    onClick={handleEncryptNote}
                    loading={isProcessing}
                    disabled={!isFormValid || isProcessing}
                    iconName="Lock"
                    iconPosition="left"
                    iconSize={16}
                  >
                    {isProcessing ? 'Encrypting Note...' : 'Encrypt Note'}
                  </Button>

                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={handleCancel}
                    disabled={isProcessing}
                    iconName="ArrowLeft"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>

            {/* Information Panel */}
            <div className="w-80 bg-surface border-l border-border p-6 overflow-y-auto">
              <EncryptionInfoPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteEncryptionSetup;