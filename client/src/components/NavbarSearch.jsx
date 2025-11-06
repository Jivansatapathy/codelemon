/* NavbarSearch component - Search input with suggestions, tag-aware search, keyboard navigation, and accessibility */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTags, getSuggestions } from '../utils/api';
import { debounce } from '../utils/debounce';
import './NavbarSearch.css';

const NavbarSearch = () => {
  const [tags, setTags] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);
  const debouncedFetch = useRef(null);

  useEffect(() => {
    // Fetch tags on mount
    const fetchTags = async () => {
      try {
        const data = await getTags();
        setTags(data.tags || []);
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      }
    };
    fetchTags();
  }, []);

  useEffect(() => {
    // Debounce search suggestions
    if (inputValue.trim().length > 0) {
      debouncedFetch.current = debounce(async (term) => {
        setIsLoading(true);
        try {
          const data = await getSuggestions(term);
          setSuggestions(data.suggestions || []);
          setIsOpen(true);
          setActiveIndex(-1);
        } catch (error) {
          console.error('Failed to fetch suggestions:', error);
          setSuggestions([]);
        } finally {
          setIsLoading(false);
        }
      }, 250);
      
      debouncedFetch.current(inputValue);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [inputValue]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.slug) {
      navigate(`/product/${suggestion.slug}`);
    } else {
      navigate(`/products?search=${encodeURIComponent(suggestion.name || inputValue)}`);
    }
    setInputValue('');
    setSuggestions([]);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!isOpen || suggestions.length === 0) {
      if (e.key === 'Enter' && inputValue.trim()) {
        handleSearch();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (activeIndex >= 0 && activeIndex < suggestions.length) {
          handleSuggestionClick(suggestions[activeIndex]);
        } else {
          handleSearch();
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setActiveIndex(-1);
        inputRef.current?.blur();
        break;
      default:
        break;
    }
  };

  const handleSearch = () => {
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    // Check if input exactly matches a tag (case-insensitive)
    const matchingTag = tags.find(tag => 
      tag.toLowerCase() === trimmedValue.toLowerCase()
    );

    if (matchingTag) {
      navigate(`/products?tag=${encodeURIComponent(matchingTag)}`);
    } else {
      navigate(`/products?search=${encodeURIComponent(trimmedValue)}`);
    }
    
    setInputValue('');
    setSuggestions([]);
    setIsOpen(false);
  };

  const handleFocus = () => {
    if (suggestions.length > 0) {
      setIsOpen(true);
    }
  };

  const handleBlur = (e) => {
    // Delay to allow click events on suggestions
    setTimeout(() => {
      if (!suggestionsRef.current?.contains(e.relatedTarget)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }, 200);
  };

  return (
    <div className="NavbarSearch">
      <div className="NavbarSearch__input-wrapper">
        <input
          ref={inputRef}
          type="text"
          className="NavbarSearch__input"
          placeholder="Search products..."
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="navbar-suggestions"
          aria-autocomplete="list"
          aria-haspopup="listbox"
        />
        
        {isOpen && (suggestions.length > 0 || isLoading) && (
          <ul
            ref={suggestionsRef}
            id="navbar-suggestions"
            className="NavbarSearch__suggestions"
            role="listbox"
            aria-label="Search suggestions"
          >
            {isLoading ? (
              <li className="NavbarSearch__suggestion-item" role="option">
                <span>Loading...</span>
              </li>
            ) : (
              suggestions.map((suggestion, index) => (
                <li
                  key={suggestion.id || index}
                  className={`NavbarSearch__suggestion-item ${
                    index === activeIndex ? 'NavbarSearch__suggestion-item--active' : ''
                  }`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onClick={() => handleSuggestionClick(suggestion)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <span className="NavbarSearch__suggestion-name">{suggestion.name}</span>
                  {suggestion.tag && (
                    <span className="NavbarSearch__suggestion-tag">{suggestion.tag}</span>
                  )}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
      
      <button
        className="NavbarSearch__button"
        onClick={handleSearch}
        aria-label="Search products"
      >
        Search
      </button>
    </div>
  );
};

export default NavbarSearch;

