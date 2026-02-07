'use client';

import { useState, useRef, useEffect } from 'react';

export default function SearchableSelect({
    label,
    placeholder,
    options,
    value,
    onChange,
    disabled,
    loading,
    getOptionLabel,
    getOptionValue,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const dropdownRef = useRef(null);
    const inputRef = useRef(null);

    // Filter options based on search term
    const filteredOptions = options.filter((option) =>
        getOptionLabel(option).toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Get selected option label
    const selectedOption = options.find((opt) => getOptionValue(opt) === value);
    const displayValue = selectedOption ? getOptionLabel(selectedOption) : '';

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchTerm('');
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (!isOpen) {
            if (e.key === 'Enter' || e.key === 'ArrowDown') {
                setIsOpen(true);
                e.preventDefault();
            }
            return;
        }

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex((prev) =>
                    prev < filteredOptions.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
                break;
            case 'Enter':
                e.preventDefault();
                if (filteredOptions[highlightedIndex]) {
                    handleSelect(filteredOptions[highlightedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                setSearchTerm('');
                break;
        }
    };

    const handleSelect = (option) => {
        onChange(getOptionValue(option));
        setIsOpen(false);
        setSearchTerm('');
        setHighlightedIndex(0);
    };

    const handleInputChange = (e) => {
        setSearchTerm(e.target.value);
        setHighlightedIndex(0);
        if (!isOpen) setIsOpen(true);
    };

    const handleInputClick = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    return (
        <div className="relative group" ref={dropdownRef}>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 ml-1">
                {label}
            </label>
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={isOpen ? searchTerm : displayValue}
                    onChange={handleInputChange}
                    onClick={handleInputClick}
                    onKeyDown={handleKeyDown}
                    disabled={disabled || loading}
                    placeholder={placeholder}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 pl-4 pr-10 text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow cursor-pointer hover:border-slate-300 dark:hover:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">
                        {isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                    </span>
                </div>
            </div>

            {/* Dropdown */}
            {isOpen && !disabled && (
                <div className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg max-h-60 overflow-auto">
                    {filteredOptions.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400 text-center">
                            No se encontraron resultados
                        </div>
                    ) : (
                        filteredOptions.map((option, index) => (
                            <div
                                key={getOptionValue(option)}
                                onClick={() => handleSelect(option)}
                                className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${index === highlightedIndex
                                        ? 'bg-primary/10 text-primary dark:text-blue-400'
                                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                                    } ${getOptionValue(option) === value
                                        ? 'font-semibold bg-primary/5'
                                        : ''
                                    }`}
                            >
                                {getOptionLabel(option)}
                            </div>
                        ))
                    )}
                </div>
            )}

            {loading && (
                <div className="mt-2 flex items-center text-xs text-slate-400">
                    <div className="animate-spin rounded-full h-3 w-3 border-2 border-primary border-t-transparent mr-1.5"></div>
                    Cargando...
                </div>
            )}
        </div>
    );
}
