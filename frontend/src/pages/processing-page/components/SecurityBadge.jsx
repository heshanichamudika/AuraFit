import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadge = () => {
  return (
    <div className="flex items-center justify-center space-x-2 text-xs md:text-sm text-muted-foreground">
      <Icon name="Shield" size={16} />
      <span>Your photos are processed securely and never stored permanently</span>
    </div>
  );
};

export default SecurityBadge;