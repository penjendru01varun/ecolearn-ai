import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Define types for our learning path data
interface LearningModule {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  completed: boolean;
}

interface LearningPath {
  id: string;
  title: string;
  description: string;
  modules: LearningModule[];
  progress: number;
}

const LearningPathPage: React.FC = () => {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [userPreferences, setUserPreferences] = useState({
    learningStyle: 'visual',
    difficulty: 'intermediate',
    interests: ['climate', 'energy', 'conservation']
  });

  // Simulate fetching personalized learning paths
  useEffect(() => {
    // In a real app, this would be an API call with user preferences
    const fetchLearningPaths = async () => {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockPaths: LearningPath[] = [
        {
          id: 'climate-101',
          title: 'Climate Change Fundamentals',
          description: 'Learn the basics of climate science, impacts, and solutions.',
          progress: 35,
          modules: [
            {
              id: 'climate-science',
              title: 'The Science of Climate Change',
              description: 'Understanding greenhouse gases, global warming, and climate systems.',
              difficulty: 'beginner',
              estimatedTime: '45 min',
              completed: true
            },
            {
              id: 'climate-impacts',
              title: 'Climate Impacts Around the World',
              description: 'Exploring how climate change affects different regions and ecosystems.',
              difficulty: 'intermediate',
              estimatedTime: '60 min',
              completed: false
            },
            {
              id: 'climate-solutions',
              title: 'Climate Solutions and Mitigation',
              description: 'Discovering technological and policy approaches to address climate change.',
              difficulty: 'intermediate',
              estimatedTime: '75 min',
              completed: false
            }
          ]
        },
        {
          id: 'renewable-energy',
          title: 'Renewable Energy Transition',
          description: 'Explore the shift from fossil fuels to clean energy sources.',
          progress: 0,
          modules: [
            {
              id: 'solar-power',
              title: 'Solar Energy Technologies',
              description: 'Understanding photovoltaics, solar thermal, and implementation strategies.',
              difficulty: 'intermediate',
              estimatedTime: '60 min',
              completed: false
            },
            {
              id: 'wind-power',
              title: 'Wind Power Systems',
              description: 'Exploring onshore and offshore wind technologies and their deployment.',
              difficulty: 'intermediate',
              estimatedTime: '45 min',
              completed: false
            },
            {
              id: 'energy-storage',
              title: 'Energy Storage Solutions',
              description: 'Learning about batteries, pumped hydro, and other storage technologies.',
              difficulty: 'advanced',
              estimatedTime: '90 min',
              completed: false
            }
          ]
        },
        {
          id: 'biodiversity',
          title: 'Biodiversity Conservation',
          description: 'Understanding the importance of biodiversity and conservation strategies.',
          progress: 0,
          modules: [
            {
              id: 'biodiversity-basics',
              title: 'Biodiversity Fundamentals',
              description: 'Understanding ecosystems, species interactions, and biodiversity metrics.',
              difficulty: 'beginner',
              estimatedTime: '50 min',
              completed: false
            },
            {
              id: 'conservation-strategies',
              title: 'Conservation Approaches',
              description: 'Exploring protected areas, restoration ecology, and sustainable management.',
              difficulty: 'intermediate',
              estimatedTime: '65 min',
              completed: false
            },
            {
              id: 'community-conservation',
              title: 'Community-Based Conservation',
              description: 'Learning about indigenous knowledge and community-led conservation efforts.',
              difficulty: 'intermediate',
              estimatedTime: '70 min',
              completed: false
            }
          ]
        }
      ];
      
      setLearningPaths(mockPaths);
      setLoading(false);
    };
    
    fetchLearningPaths();
  }, []);

  // Function to handle preference changes (in a real app, this would update the learning paths)
  const handlePreferenceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserPreferences(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6">Your Personalized Learning Paths</h1>
        
        {/* Preferences Section */}
        <div className="mb-8 p-4 bg-gray-50 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Customize Your Learning Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Learning Style</label>
              <select 
                name="learningStyle" 
                value={userPreferences.learningStyle}
                onChange={handlePreferenceChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="visual">Visual</option>
                <option value="auditory">Auditory</option>
                <option value="reading">Reading/Writing</option>
                <option value="kinesthetic">Kinesthetic</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty Level</label>
              <select 
                name="difficulty" 
                value={userPreferences.difficulty}
                onChange={handlePreferenceChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-300">
                Update Preferences
              </button>
            </div>
          </div>
        </div>
        
        {/* Learning Paths */}
        <div className="space-y-6">
          {learningPaths.map(path => (
            <div key={path.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <h3 className="text-xl font-semibold">{path.title}</h3>
                <p className="text-gray-600">{path.description}</p>
                
                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{path.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-green-600 h-2.5 rounded-full" 
                      style={{ width: `${path.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              {/* Modules */}
              <div className="divide-y divide-gray-200">
                {path.modules.map(module => (
                  <div key={module.id} className="p-4 hover:bg-gray-50">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        {module.completed ? (
                          <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                      </div>
                      <div className="ml-3 flex-1">
                        <div className="flex justify-between">
                          <h4 className="text-lg font-medium">{module.title}</h4>
                          <span className="text-sm text-gray-500">{module.estimatedTime}</span>
                        </div>
                        <p className="text-gray-600 mt-1">{module.description}</p>
                        <div className="mt-2 flex items-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            module.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                            module.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {module.difficulty}
                          </span>
                          <Link 
                            to={`/content/${module.id}`}
                            className="ml-4 text-sm font-medium text-green-600 hover:text-green-500"
                          >
                            {module.completed ? 'Review Again' : 'Start Learning'}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearningPathPage;