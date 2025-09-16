import React, { useState, useEffect } from 'react';
import { accessibilityService, AccessibilityOptions, CulturalAdaptationOptions } from '../services/AccessibilityService';

const SettingsPage: React.FC = () => {
  // State for accessibility options
  const [accessibilityOptions, setAccessibilityOptions] = useState<AccessibilityOptions>({
    screenReader: false,
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    simplifiedLanguage: false,
    audioDescriptions: false,
    keyboardNavigation: true
  });

  // State for cultural options
  const [culturalOptions, setculturalOptions] = useState<CulturalAdaptationOptions>({
    language: 'en',
    region: 'global',
    useLocalExamples: true,
    adaptMetrics: true,
    localTerminology: true
  });

  // Mock user ID for the prototype
  const userId = 'user-123';

  // Load user settings on component mount
  useEffect(() => {
    const userAccessibilitySettings = accessibilityService.getUserAccessibilitySettings(userId);
    const userCulturalSettings = accessibilityService.getUserCulturalSettings(userId);
    
    setAccessibilityOptions(userAccessibilitySettings);
    setculturalOptions(userCulturalSettings);
  }, []);

  // Handle accessibility option changes
  const handleAccessibilityChange = (option: keyof AccessibilityOptions) => {
    const updatedOptions = {
      ...accessibilityOptions,
      [option]: !accessibilityOptions[option]
    };
    
    setAccessibilityOptions(updatedOptions);
    accessibilityService.updateAccessibilitySettings(userId, updatedOptions);
  };

  // Handle cultural option changes
  const handleCulturalChange = (option: keyof CulturalAdaptationOptions, value: string | boolean) => {
    const updatedOptions = {
      ...culturalOptions,
      [option]: value
    };
    
    setculturalOptions(updatedOptions);
    accessibilityService.updateCulturalSettings(userId, updatedOptions);
  };

  // Available languages
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ar', name: 'Arabic' }
  ];

  // Available regions
  const regions = [
    { code: 'global', name: 'Global' },
    { code: 'us', name: 'United States' },
    { code: 'eu', name: 'European Union' },
    { code: 'india', name: 'India' },
    { code: 'china', name: 'China' },
    { code: 'africa', name: 'Africa' },
    { code: 'latam', name: 'Latin America' },
    { code: 'oceania', name: 'Australia & Oceania' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-green-700">Settings</h1>
      
      {/* Accessibility Settings */}
      <section className="mb-12 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-green-600">Accessibility Settings</h2>
        <p className="text-gray-600 mb-6">
          Customize your learning experience to meet your accessibility needs.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(accessibilityOptions).map(([key, value]) => (
            <div key={key} className="flex items-center">
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={value as boolean}
                  onChange={() => handleAccessibilityChange(key as keyof AccessibilityOptions)}
                />
                <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                <span className="ms-3 text-gray-700 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </span>
              </label>
            </div>
          ))}
        </div>
      </section>
      
      {/* Cultural Adaptation Settings */}
      <section className="mb-12 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-green-600">Cultural Adaptation</h2>
        <p className="text-gray-600 mb-6">
          Customize content to be more relevant to your cultural context and preferences.
        </p>
        
        <div className="space-y-6">
          {/* Language Selection */}
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Language
            </label>
            <select
              id="language"
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              value={culturalOptions.language}
              onChange={(e) => handleCulturalChange('language', e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
          
          {/* Region Selection */}
          <div>
            <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-2">
              Regional Context
            </label>
            <select
              id="region"
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              value={culturalOptions.region}
              onChange={(e) => handleCulturalChange('region', e.target.value)}
            >
              {regions.map(region => (
                <option key={region.code} value={region.code}>{region.name}</option>
              ))}
            </select>
          </div>
          
          {/* Boolean Options */}
          <div className="space-y-3">
            <div className="flex items-center">
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={culturalOptions.useLocalExamples}
                  onChange={() => handleCulturalChange('useLocalExamples', !culturalOptions.useLocalExamples)}
                />
                <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                <span className="ms-3 text-gray-700">Use local examples and case studies</span>
              </label>
            </div>
            
            <div className="flex items-center">
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={culturalOptions.adaptMetrics}
                  onChange={() => handleCulturalChange('adaptMetrics', !culturalOptions.adaptMetrics)}
                />
                <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                <span className="ms-3 text-gray-700">Adapt measurements to local standards (e.g., metric/imperial)</span>
              </label>
            </div>
            
            <div className="flex items-center">
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={culturalOptions.localTerminology}
                  onChange={() => handleCulturalChange('localTerminology', !culturalOptions.localTerminology)}
                />
                <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                <span className="ms-3 text-gray-700">Use local terminology and expressions</span>
              </label>
            </div>
          </div>
        </div>
      </section>
      
      {/* Learning Preferences */}
      <section className="mb-12 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-green-600">Learning Preferences</h2>
        <p className="text-gray-600 mb-6">
          Set your preferred learning style and content format to enhance your learning experience.
        </p>
        
        <div className="space-y-6">
          {/* Learning Style */}
          <div>
            <label htmlFor="learningStyle" className="block text-sm font-medium text-gray-700 mb-2">
              Learning Style
            </label>
            <select
              id="learningStyle"
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              defaultValue="visual"
            >
              <option value="visual">Visual (videos, diagrams, infographics)</option>
              <option value="auditory">Auditory (lectures, discussions, audio)</option>
              <option value="reading">Reading/Writing (articles, text-based)</option>
              <option value="interactive">Interactive (simulations, exercises, quizzes)</option>
            </select>
          </div>
          
          {/* Difficulty Level */}
          <div>
            <label htmlFor="difficultyLevel" className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Difficulty Level
            </label>
            <select
              id="difficultyLevel"
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              defaultValue="intermediate"
            >
              <option value="beginner">Beginner (foundational concepts)</option>
              <option value="intermediate">Intermediate (applied knowledge)</option>
              <option value="advanced">Advanced (complex topics and analysis)</option>
            </select>
          </div>
          
          {/* Content Format Preferences */}
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Content Formats
            </span>
            <div className="space-y-2">
              <div className="flex items-center">
                <input
                  id="format-articles"
                  type="checkbox"
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label htmlFor="format-articles" className="ml-2 block text-sm text-gray-700">
                  Articles and text-based content
                </label>
              </div>
              <div className="flex items-center">
                <input
                  id="format-videos"
                  type="checkbox"
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label htmlFor="format-videos" className="ml-2 block text-sm text-gray-700">
                  Videos and animations
                </label>
              </div>
              <div className="flex items-center">
                <input
                  id="format-interactive"
                  type="checkbox"
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label htmlFor="format-interactive" className="ml-2 block text-sm text-gray-700">
                  Interactive simulations and exercises
                </label>
              </div>
              <div className="flex items-center">
                <input
                  id="format-quizzes"
                  type="checkbox"
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  defaultChecked
                />
                <label htmlFor="format-quizzes" className="ml-2 block text-sm text-gray-700">
                  Quizzes and assessments
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Save Button */}
      <div className="flex justify-end">
        <button
          type="button"
          className="px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
          onClick={() => alert('Settings saved successfully!')}
        >
          Save All Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;