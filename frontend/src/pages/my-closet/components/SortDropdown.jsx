import React from 'react';
import Select from '../../../components/ui/Select';

const SortDropdown = ({ value, onChange, options }) => {
  return (
    <div className="w-full md:w-64">
      <Select
        label="Sort by"
        options={options}
        value={value}
        onChange={onChange}
        className="w-full"
      />
    </div>
  );
};

export default SortDropdown;