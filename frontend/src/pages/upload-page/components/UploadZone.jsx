import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const UploadZone = ({ 
  title, 
  description, 
  icon, 
  acceptedFormats, 
  onFileSelect, 
  selectedFile,
  error 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragging(false);

    const files = e?.dataTransfer?.files;
    if (files && files?.length > 0) {
      handleFileValidation(files?.[0]);
    }
  };

  const handleFileValidation = (file) => {
    const maxSize = 10 * 1024 * 1024;
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (!allowedTypes?.includes(file?.type)) {
      onFileSelect(null, 'Please upload a valid image file (JPG, PNG, or WEBP)');
      return;
    }

    if (file?.size > maxSize) {
      onFileSelect(null, 'File size must be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onFileSelect({ file, preview: e?.target?.result }, null);
    };
    reader?.readAsDataURL(file);
  };

  const handleFileInput = (e) => {
    const files = e?.target?.files;
    if (files && files?.length > 0) {
      handleFileValidation(files?.[0]);
    }
  };

  const handleRemoveFile = () => {
    onFileSelect(null, null);
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-sm md:text-base text-muted-foreground mb-4">
        {description}
      </p>
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !selectedFile && fileInputRef?.current?.click()}
        className={`
          relative border-2 border-dashed rounded-lg transition-all duration-base
          ${isDragging 
            ? 'border-primary bg-primary/5 scale-[1.02]' 
            : error 
              ? 'border-error bg-error/5' 
              : selectedFile 
                ? 'border-success bg-success/5' :'border-border bg-card hover:border-primary/50 hover:bg-muted/50'
          }
          ${!selectedFile ? 'cursor-pointer' : ''}
          min-h-[280px] md:min-h-[320px] lg:min-h-[360px]
          flex items-center justify-center
          p-4 md:p-6
        `}
      >
        {!selectedFile ? (
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name={icon} size={32} color="var(--color-primary)" />
              </div>
            </div>
            <p className="text-base md:text-lg font-medium text-foreground mb-2">
              {isDragging ? 'Drop your image here' : 'Drag & drop your image'}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              or click to browse
            </p>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-md">
              <Icon name="Upload" size={16} color="var(--color-primary)" />
              <span className="text-sm font-medium text-primary">
                Choose File
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              {acceptedFormats}
            </p>
          </div>
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[280px] md:max-w-[320px] aspect-[3/4] rounded-lg overflow-hidden shadow-warm-md">
              <Image
                src={selectedFile?.preview}
                alt="Uploaded preview showing selected image for virtual try-on processing"
                className="w-full h-full object-cover"
              />
            </div>
            <button
              onClick={(e) => {
                e?.stopPropagation();
                handleRemoveFile();
              }}
              className="absolute top-2 right-2 p-2 bg-error text-error-foreground rounded-full shadow-warm-md hover:scale-110 transition-all duration-base active:scale-95"
              aria-label="Remove uploaded image"
            >
              <Icon name="X" size={20} />
            </button>
            <div className="mt-4 flex items-center space-x-2 text-success">
              <Icon name="CheckCircle2" size={20} />
              <span className="text-sm font-medium">Image uploaded successfully</span>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleFileInput}
          className="hidden"
          aria-label={`Upload ${title?.toLowerCase()}`}
        />
      </div>
      {error && (
        <div className="mt-3 flex items-start space-x-2 text-error">
          <Icon name="AlertCircle" size={16} className="flex-shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default UploadZone;