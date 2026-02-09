import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TryOnHistoryCard = ({ history, onViewResult, onDeleteItem }) => {
  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleExpand = (id) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet?.has(id)) {
        newSet?.delete(id);
      } else {
        newSet?.add(id);
      }
      return newSet;
    });
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now - d);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return d?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const groupedHistory = history?.reduce((acc, item) => {
    const date = formatDate(item?.date);
    if (!acc?.[date]) {
      acc[date] = [];
    }
    acc?.[date]?.push(item);
    return acc;
  }, {});

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
            <Icon name="History" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
              Try-On History
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {history?.length} total try-ons
            </p>
          </div>
        </div>
      </div>
      {history?.length === 0 ? (
        <div className="text-center py-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <Icon name="Clock" size={32} color="var(--color-muted-foreground)" />
            </div>
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            No History Yet
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Your try-on history will appear here once you start using the virtual try-on feature
          </p>
          <Button
            variant="default"
            onClick={() => window.location.href = '/upload-page'}
            iconName="Camera"
            iconPosition="left"
          >
            Start Try-On
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedHistory)?.map(([date, items]) => (
            <div key={date}>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-px flex-1 bg-border" />
                <span className="text-sm font-medium text-muted-foreground px-3">
                  {date}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="space-y-3">
                {items?.map((item) => {
                  const isExpanded = expandedItems?.has(item?.id);
                  return (
                    <div
                      key={item?.id}
                      className="bg-background rounded-lg border border-border overflow-hidden hover:shadow-warm-sm transition-all duration-base"
                    >
                      <div className="p-4">
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-md overflow-hidden bg-muted">
                            <Image
                              src={item?.thumbnail}
                              alt={item?.thumbnailAlt}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1 min-w-0">
                                <h3 className="text-base font-medium text-foreground mb-1">
                                  {item?.garmentName}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(item.date)?.toLocaleTimeString('en-US', {
                                    hour: 'numeric',
                                    minute: '2-digit'
                                  })}
                                </p>
                              </div>
                              <button
                                onClick={() => toggleExpand(item?.id)}
                                className="flex-shrink-0 p-1 hover:bg-muted rounded transition-all duration-base active:scale-[0.95]"
                              >
                                <Icon
                                  name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                                  size={20}
                                  color="var(--color-muted-foreground)"
                                />
                              </button>
                            </div>

                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Icon name="Target" size={14} color="var(--color-success)" />
                                <span className="text-sm font-medium text-success data-text">
                                  {item?.fitScore}%
                                </span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Icon name="Palette" size={14} color="var(--color-muted-foreground)" />
                                <span className="text-sm text-muted-foreground capitalize">
                                  {item?.background}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-border">
                            <div className="flex flex-wrap gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onViewResult(item?.id)}
                                iconName="Eye"
                                iconPosition="left"
                              >
                                View Result
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onDeleteItem(item?.id)}
                                iconName="Trash2"
                                iconPosition="left"
                              >
                                Delete
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TryOnHistoryCard;