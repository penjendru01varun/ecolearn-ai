import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

interface ContentSection {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'video' | 'quiz';
  videoUrl?: string;
  questions?: {
    question: string;
    options: string[];
    correctAnswer: number;
  }[];
}

interface ModuleContent {
  id: string;
  title: string;
  description: string;
  sections: ContentSection[];
  nextModuleId?: string;
  nextModuleTitle?: string;
}

const ContentPage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [content, setContent] = useState<ModuleContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [userProgress, setUserProgress] = useState(0);

  // Simulate fetching content for the specific module
  useEffect(() => {
    const fetchContent = async () => {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock data based on moduleId
      let mockContent: ModuleContent;
      
      switch(moduleId) {
        case 'climate-science':
          mockContent = {
            id: 'climate-science',
            title: 'The Science of Climate Change',
            description: 'Understanding greenhouse gases, global warming, and climate systems.',
            sections: [
              {
                id: 'intro',
                title: 'Introduction to Climate Science',
                type: 'text',
                content: `
                  <h2>What is Climate Change?</h2>
                  <p>Climate change refers to significant changes in global temperature, precipitation, wind patterns, and other measures of climate that occur over several decades or longer.</p>
                  
                  <p>While the Earth's climate has changed throughout history, the current trend is of particular significance because it is primarily caused by human activities since the mid-20th century and is proceeding at an unprecedented rate.</p>
                  
                  <h3>Key Indicators of Climate Change</h3>
                  <ul>
                    <li>Rising global temperatures</li>
                    <li>Warming oceans</li>
                    <li>Shrinking ice sheets and glacial retreat</li>
                    <li>Decreased snow cover</li>
                    <li>Sea level rise</li>
                    <li>Declining Arctic sea ice</li>
                    <li>Increase in extreme weather events</li>
                    <li>Ocean acidification</li>
                  </ul>
                `
              },
              {
                id: 'greenhouse',
                title: 'The Greenhouse Effect',
                type: 'video',
                content: 'This video explains how the greenhouse effect works and how human activities are enhancing it.',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder URL
              },
              {
                id: 'climate-quiz',
                title: 'Test Your Knowledge',
                type: 'quiz',
                content: 'Let\'s see how much you\'ve learned about climate science.',
                questions: [
                  {
                    question: 'Which of the following is NOT a greenhouse gas?',
                    options: ['Carbon dioxide (CO₂)', 'Methane (CH₄)', 'Nitrogen (N₂)', 'Water vapor (H₂O)'],
                    correctAnswer: 2
                  },
                  {
                    question: 'What is the primary cause of the current trend in global warming?',
                    options: [
                      'Natural variations in Earth\'s orbit',
                      'Increased solar activity',
                      'Human activities like burning fossil fuels',
                      'Volcanic eruptions'
                    ],
                    correctAnswer: 2
                  },
                  {
                    question: 'Approximately how much has the global average temperature risen since pre-industrial times?',
                    options: ['0.2°C', '1.1°C', '2.5°C', '4.0°C'],
                    correctAnswer: 1
                  }
                ]
              }
            ],
            nextModuleId: 'climate-impacts',
            nextModuleTitle: 'Climate Impacts Around the World'
          };
          break;
          
        case 'solar-power':
          mockContent = {
            id: 'solar-power',
            title: 'Solar Energy Technologies',
            description: 'Understanding photovoltaics, solar thermal, and implementation strategies.',
            sections: [
              {
                id: 'pv-basics',
                title: 'Photovoltaic Technology Basics',
                type: 'text',
                content: `
                  <h2>How Photovoltaic (PV) Cells Work</h2>
                  <p>Photovoltaic cells, commonly called solar cells, convert sunlight directly into electricity. When light strikes the cell, it excites electrons in the silicon material, creating an electric current.</p>
                  
                  <h3>Types of Solar PV Technologies</h3>
                  <ul>
                    <li><strong>Monocrystalline silicon</strong> - Made from single-crystal silicon; highest efficiency but most expensive</li>
                    <li><strong>Polycrystalline silicon</strong> - Made from multiple silicon fragments; less efficient but more affordable</li>
                    <li><strong>Thin-film</strong> - Made by depositing one or more thin layers of photovoltaic material on a substrate; flexible and lightweight</li>
                    <li><strong>Bifacial panels</strong> - Capture sunlight from both sides of the panel</li>
                  </ul>
                  
                  <p>The efficiency of commercial solar panels typically ranges from 15% to 22%, though laboratory cells have achieved over 47% efficiency.</p>
                `
              },
              {
                id: 'solar-thermal',
                title: 'Solar Thermal Systems',
                type: 'text',
                content: `
                  <h2>Solar Thermal Energy</h2>
                  <p>Unlike photovoltaics, which directly convert sunlight to electricity, solar thermal technologies capture heat from the sun and use it for heating or to generate electricity.</p>
                  
                  <h3>Major Solar Thermal Technologies</h3>
                  <ul>
                    <li><strong>Solar water heating</strong> - Uses collectors to heat water for residential or commercial use</li>
                    <li><strong>Concentrated solar power (CSP)</strong> - Uses mirrors to concentrate sunlight onto receivers that collect solar energy and convert it to heat, which is then used to produce electricity</li>
                    <li><strong>Solar cookers</strong> - Devices that use sunlight for cooking, drying, and pasteurization</li>
                  </ul>
                  
                  <p>CSP systems can incorporate thermal energy storage, allowing them to produce electricity when the sun isn't shining.</p>
                `
              },
              {
                id: 'solar-quiz',
                title: 'Solar Energy Quiz',
                type: 'quiz',
                content: 'Test your understanding of solar energy technologies.',
                questions: [
                  {
                    question: 'Which type of solar panel typically has the highest efficiency?',
                    options: ['Thin-film', 'Polycrystalline', 'Monocrystalline', 'Amorphous silicon'],
                    correctAnswer: 2
                  },
                  {
                    question: 'What is the main difference between PV and CSP systems?',
                    options: [
                      'PV works at night, CSP only works during daytime',
                      'PV directly converts sunlight to electricity, CSP uses heat',
                      'PV is for residential use only, CSP is for utilities',
                      'PV is a newer technology than CSP'
                    ],
                    correctAnswer: 1
                  },
                  {
                    question: 'Which factor does NOT affect solar panel efficiency?',
                    options: ['Temperature', 'Shading', 'Panel orientation', 'The color of the building'],
                    correctAnswer: 3
                  }
                ]
              }
            ],
            nextModuleId: 'wind-power',
            nextModuleTitle: 'Wind Power Systems'
          };
          break;
          
        default:
          // Generic content for any other module ID
          mockContent = {
            id: moduleId || 'unknown',
            title: 'Learning Module Content',
            description: 'This module content is being developed.',
            sections: [
              {
                id: 'placeholder',
                title: 'Content Coming Soon',
                type: 'text',
                content: `
                  <div class="text-center py-10">
                    <h2 class="text-xl font-semibold">We're working on this content!</h2>
                    <p class="mt-4">This learning module is currently under development. Please check back soon for updates.</p>
                  </div>
                `
              }
            ]
          };
      }
      
      setContent(mockContent);
      setLoading(false);
      // Initialize quiz answers array if there are quiz sections
      const quizSection = mockContent.sections.find(section => section.type === 'quiz');
      if (quizSection && quizSection.questions) {
        setQuizAnswers(new Array(quizSection.questions.length).fill(-1));
      }
    };
    
    if (moduleId) {
      fetchContent();
    }
  }, [moduleId]);

  // Handle quiz answer selection
  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    if (quizSubmitted) return;
    
    const newAnswers = [...quizAnswers];
    newAnswers[questionIndex] = answerIndex;
    setQuizAnswers(newAnswers);
  };

  // Handle quiz submission
  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    // In a real app, you would send this to the backend
    // and update the user's progress
    setUserProgress(100);
  };

  // Navigate between sections
  const navigateToSection = (index: number) => {
    if (index >= 0 && content && index < content.sections.length) {
      setCurrentSectionIndex(index);
      window.scrollTo(0, 0);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold">Module Not Found</h2>
        <p className="mt-4">We couldn't find the learning module you're looking for.</p>
        <Link to="/learning-paths" className="mt-6 inline-block text-green-600 hover:text-green-700">
          Return to Learning Paths
        </Link>
      </div>
    );
  }

  const currentSection = content.sections[currentSectionIndex];

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Module header */}
      <div className="bg-green-700 text-white p-6">
        <h1 className="text-2xl font-bold">{content.title}</h1>
        <p className="mt-2">{content.description}</p>
        
        {/* Progress indicator */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>{userProgress}%</span>
          </div>
          <div className="w-full bg-green-900 rounded-full h-2.5">
            <div 
              className="bg-green-300 h-2.5 rounded-full" 
              style={{ width: `${userProgress}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Content navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex overflow-x-auto">
          {content.sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => navigateToSection(index)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
                currentSectionIndex === index
                  ? 'border-b-2 border-green-500 text-green-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {section.title}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Current section content */}
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-4">{currentSection.title}</h2>
        
        {currentSection.type === 'text' && (
          <div 
            className="prose max-w-none" 
            dangerouslySetInnerHTML={{ __html: currentSection.content }}
          />
        )}
        
        {currentSection.type === 'video' && (
          <div>
            <p className="mb-4">{currentSection.content}</p>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src={currentSection.videoUrl}
                title={currentSection.title}
                className="w-full h-96 border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
        
        {currentSection.type === 'quiz' && (
          <div>
            <p className="mb-6">{currentSection.content}</p>
            
            {currentSection.questions?.map((q, qIndex) => (
              <div key={qIndex} className="mb-8 p-4 border border-gray-200 rounded-lg">
                <h3 className="font-medium mb-3">Question {qIndex + 1}: {q.question}</h3>
                <div className="space-y-2">
                  {q.options.map((option, oIndex) => (
                    <div 
                      key={oIndex} 
                      className={`p-3 border rounded-lg cursor-pointer ${
                        quizAnswers[qIndex] === oIndex
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      } ${
                        quizSubmitted && oIndex === q.correctAnswer
                          ? 'border-green-500 bg-green-100'
                          : quizSubmitted && quizAnswers[qIndex] === oIndex && oIndex !== q.correctAnswer
                            ? 'border-red-500 bg-red-100'
                            : ''
                      }`}
                      onClick={() => handleAnswerSelect(qIndex, oIndex)}
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className={`w-5 h-5 border rounded-full flex items-center justify-center ${
                            quizAnswers[qIndex] === oIndex ? 'border-green-500 bg-green-500' : 'border-gray-300'
                          }`}>
                            {quizAnswers[qIndex] === oIndex && (
                              <div className="w-2 h-2 rounded-full bg-white"></div>
                            )}
                          </div>
                        </div>
                        <div className="ml-3">
                          <span>{option}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {quizSubmitted && (
                  <div className="mt-3 text-sm">
                    {quizAnswers[qIndex] === q.correctAnswer ? (
                      <p className="text-green-600">Correct! Well done.</p>
                    ) : (
                      <p className="text-red-600">
                        Incorrect. The correct answer is: {q.options[q.correctAnswer]}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
            
            {!quizSubmitted && (
              <button
                onClick={handleQuizSubmit}
                disabled={quizAnswers.includes(-1)}
                className={`mt-4 px-6 py-2 rounded-md font-medium ${
                  quizAnswers.includes(-1)
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Submit Answers
              </button>
            )}
            
            {quizSubmitted && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-medium text-green-800">Quiz Completed!</h3>
                <p className="mt-2 text-green-700">
                  You've completed this section. Your progress has been saved.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Navigation buttons */}
      <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-between">
        <button
          onClick={() => navigateToSection(currentSectionIndex - 1)}
          disabled={currentSectionIndex === 0}
          className={`px-4 py-2 rounded-md ${
            currentSectionIndex === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Previous Section
        </button>
        
        {currentSectionIndex < content.sections.length - 1 ? (
          <button
            onClick={() => navigateToSection(currentSectionIndex + 1)}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Next Section
          </button>
        ) : content.nextModuleId ? (
          <Link
            to={`/content/${content.nextModuleId}`}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Next Module: {content.nextModuleTitle}
          </Link>
        ) : (
          <Link
            to="/learning-paths"
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Back to Learning Paths
          </Link>
        )}
      </div>
    </div>
  );
};

export default ContentPage;