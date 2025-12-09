import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
  className?: string; // Allow custom classes per option (for styles)
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  className?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ 
  value, 
  onChange, 
  options, 
  placeholder = "请选择...",
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-2 text-sm border-2 border-[var(--border-color)] rounded-lg bg-[var(--card-bg)] text-[var(--text-color)] focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:outline-none transition-all"
      >
        <div className="flex items-center gap-2 truncate">
          {selectedOption ? (
              <>
                {selectedOption.icon && <span className="flex-shrink-0">{selectedOption.icon}</span>}
                <span className={`truncate ${selectedOption.className || ''}`}>{selectedOption.label}</span>
              </>
          ) : (
             <span className="text-gray-400">{placeholder}</span>
          )}
        </div>
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        // Added z-50 and standard positioning, removed overflow constraints if parent allows
        <div className="absolute z-[200] w-full mt-1 max-h-60 overflow-y-auto bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-lg shadow-xl animate-in fade-in zoom-in-95 duration-200">
          <div className="p-1">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors text-left group
                     ${option.value === value 
                        ? 'bg-[var(--primary-color)] text-black font-bold' 
                        : 'hover:bg-[var(--bg-color)] text-[var(--text-color)]'}
                  `}
                >
                  <div className="flex items-center gap-2 truncate">
                    {option.icon}
                    <span className={option.className || ''}>{option.label}</span>
                  </div>
                  {option.value === value && <Check size={14} />}
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomSelect;