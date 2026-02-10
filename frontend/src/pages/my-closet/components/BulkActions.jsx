import React from 'react';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const BulkActions = ({ selectedCount, totalCount, onSelectAll, onDeselectAll, onDeleteSelected, onDownloadSelected }) => {
  const allSelected = selectedCount === totalCount && totalCount > 0;

  return (
    <div className="bg-card border border-border rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
      <div className="flex items-center space-x-3">
        <Checkbox
          checked={allSelected}
          onChange={(e) => e?.target?.checked ? onSelectAll() : onDeselectAll()}
          label={`${selectedCount} of ${totalCount} selected`}
        />
      </div>
      {selectedCount > 0 && (
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={onDownloadSelected}
            className="flex-1 sm:flex-initial"
          >
            Download
          </Button>
          <Button
            variant="destructive"
            size="sm"
            iconName="Trash2"
            iconPosition="left"
            onClick={onDeleteSelected}
            className="flex-1 sm:flex-initial"
          >
            Delete
          </Button>
        </div>
      )}
    </div>
  );
};

export default BulkActions;