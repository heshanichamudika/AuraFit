import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const AccountSettingsCard = ({ userEmail, onUpdateEmail, onUpdatePassword }) => {
  const [email, setEmail] = useState(userEmail);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isUpdatingEmail, setIsUpdatingEmail] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
      return 'Email is required';
    }
    if (!emailRegex?.test(value)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const validatePassword = () => {
    if (!currentPassword) {
      return 'Current password is required';
    }
    if (!newPassword) {
      return 'New password is required';
    }
    if (newPassword?.length < 8) {
      return 'Password must be at least 8 characters';
    }
    if (newPassword !== confirmPassword) {
      return 'Passwords do not match';
    }
    return '';
  };

  const handleEmailUpdate = async () => {
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      return;
    }

    setIsUpdatingEmail(true);
    setEmailError('');
    
    setTimeout(() => {
      onUpdateEmail(email);
      setIsUpdatingEmail(false);
    }, 1500);
  };

  const handlePasswordUpdate = async () => {
    const error = validatePassword();
    if (error) {
      setPasswordError(error);
      return;
    }

    if (currentPassword !== 'TryOn@2024') {
      setPasswordError('Current password is incorrect');
      return;
    }

    setIsUpdatingPassword(true);
    setPasswordError('');
    
    setTimeout(() => {
      onUpdatePassword(newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setIsUpdatingPassword(false);
    }, 1500);
  };

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
          <Icon name="User" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Account Settings
        </h2>
      </div>
      <div className="space-y-8">
        <div>
          <h3 className="text-base md:text-lg font-medium text-foreground mb-4">
            Email Address
          </h3>
          <div className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e?.target?.value);
                setEmailError('');
              }}
              error={emailError}
              required
            />
            <Button
              variant="default"
              onClick={handleEmailUpdate}
              loading={isUpdatingEmail}
              disabled={email === userEmail}
              iconName="Save"
              iconPosition="left"
            >
              Update Email
            </Button>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <h3 className="text-base md:text-lg font-medium text-foreground mb-4">
            Change Password
          </h3>
          <div className="space-y-4">
            <Input
              type="password"
              label="Current Password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e?.target?.value);
                setPasswordError('');
              }}
              required
            />
            <Input
              type="password"
              label="New Password"
              placeholder="Enter new password (min 8 characters)"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e?.target?.value);
                setPasswordError('');
              }}
              required
            />
            <Input
              type="password"
              label="Confirm New Password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e?.target?.value);
                setPasswordError('');
              }}
              error={passwordError}
              required
            />
            <Button
              variant="default"
              onClick={handlePasswordUpdate}
              loading={isUpdatingPassword}
              disabled={!currentPassword || !newPassword || !confirmPassword}
              iconName="Lock"
              iconPosition="left"
            >
              Update Password
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettingsCard;