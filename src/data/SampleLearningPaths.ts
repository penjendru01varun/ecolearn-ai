/**
 * SampleLearningPaths.ts
 * 
 * This file contains sample learning paths and content for the EcoLearn AI platform.
 * These samples demonstrate how personalized learning paths can be structured
 * for different user profiles and interests.
 */

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTimeMinutes: number;
  prerequisites: string[];
  topics: string[];
  contentType: 'article' | 'video' | 'interactive' | 'quiz';
  interactivityLevel: 'low' | 'medium' | 'high';
  mediaRichness: 'text-only' | 'images' | 'video' | 'interactive';
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  targetAudience: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTimeHours: number;
  modules: LearningModule[];
  skills: string[];
  outcomes: string[];
}

// Sample learning modules for climate science
export const climateModules: LearningModule[] = [
  {
    id: 'climate-basics',
    title: 'Climate Science Fundamentals',
    description: 'An introduction to the basic principles of climate science, the greenhouse effect, and global warming.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 30,
    prerequisites: [],
    topics: ['climate science', 'greenhouse effect', 'global warming'],
    contentType: 'article',
    interactivityLevel: 'low',
    mediaRichness: 'images'
  },
  {
    id: 'climate-evidence',
    title: 'Evidence of Climate Change',
    description: 'Explore the scientific evidence for climate change, including temperature records, ice core data, and sea level rise.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 45,
    prerequisites: ['climate-basics'],
    topics: ['climate evidence', 'temperature records', 'ice cores', 'sea level'],
    contentType: 'interactive',
    interactivityLevel: 'medium',
    mediaRichness: 'interactive'
  },
  {
    id: 'climate-impacts',
    title: 'Climate Change Impacts',
    description: 'Learn about the current and projected impacts of climate change on ecosystems, weather patterns, and human societies.',
    difficulty: 'intermediate',
    estimatedTimeMinutes: 60,
    prerequisites: ['climate-evidence'],
    topics: ['climate impacts', 'extreme weather', 'biodiversity loss', 'human health'],
    contentType: 'video',
    interactivityLevel: 'medium',
    mediaRichness: 'video'
  },
  {
    id: 'climate-models',
    title: 'Climate Modeling and Prediction',
    description: 'Understand how scientists model climate systems and make predictions about future climate scenarios.',
    difficulty: 'advanced',
    estimatedTimeMinutes: 75,
    prerequisites: ['climate-impacts'],
    topics: ['climate models', 'prediction', 'scenarios', 'uncertainty'],
    contentType: 'interactive',
    interactivityLevel: 'high',
    mediaRichness: 'interactive'
  },
  {
    id: 'climate-quiz',
    title: 'Climate Science Knowledge Check',
    description: 'Test your understanding of climate science concepts with this comprehensive quiz.',
    difficulty: 'intermediate',
    estimatedTimeMinutes: 20,
    prerequisites: ['climate-basics', 'climate-evidence', 'climate-impacts'],
    topics: ['climate science', 'assessment'],
    contentType: 'quiz',
    interactivityLevel: 'high',
    mediaRichness: 'images'
  }
];

// Sample learning modules for renewable energy
export const renewableEnergyModules: LearningModule[] = [
  {
    id: 'renewable-intro',
    title: 'Introduction to Renewable Energy',
    description: 'An overview of different renewable energy sources and their role in sustainable development.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 30,
    prerequisites: [],
    topics: ['renewable energy', 'sustainability', 'energy transition'],
    contentType: 'article',
    interactivityLevel: 'low',
    mediaRichness: 'images'
  },
  {
    id: 'solar-power',
    title: 'Solar Energy Technologies',
    description: 'Explore how solar energy works, different solar technologies, and their applications.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 45,
    prerequisites: ['renewable-intro'],
    topics: ['solar energy', 'photovoltaics', 'solar thermal', 'applications'],
    contentType: 'video',
    interactivityLevel: 'medium',
    mediaRichness: 'video'
  },
  {
    id: 'wind-power',
    title: 'Wind Energy Systems',
    description: 'Learn about wind turbine technology, wind farm design, and the economics of wind energy.',
    difficulty: 'intermediate',
    estimatedTimeMinutes: 50,
    prerequisites: ['renewable-intro'],
    topics: ['wind energy', 'turbines', 'wind farms', 'economics'],
    contentType: 'interactive',
    interactivityLevel: 'medium',
    mediaRichness: 'interactive'
  },
  {
    id: 'energy-storage',
    title: 'Energy Storage Solutions',
    description: 'Understand the importance of energy storage for renewable energy systems and explore different storage technologies.',
    difficulty: 'advanced',
    estimatedTimeMinutes: 60,
    prerequisites: ['solar-power', 'wind-power'],
    topics: ['energy storage', 'batteries', 'pumped hydro', 'hydrogen'],
    contentType: 'article',
    interactivityLevel: 'low',
    mediaRichness: 'images'
  },
  {
    id: 'renewable-integration',
    title: 'Grid Integration of Renewables',
    description: 'Explore the challenges and solutions for integrating variable renewable energy sources into the electrical grid.',
    difficulty: 'advanced',
    estimatedTimeMinutes: 70,
    prerequisites: ['energy-storage'],
    topics: ['grid integration', 'smart grids', 'demand response', 'microgrids'],
    contentType: 'interactive',
    interactivityLevel: 'high',
    mediaRichness: 'interactive'
  }
];

// Sample learning modules for sustainable living
export const sustainableLivingModules: LearningModule[] = [
  {
    id: 'eco-lifestyle',
    title: 'Sustainable Lifestyle Basics',
    description: 'Learn about practical ways to reduce your environmental footprint through everyday choices.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 40,
    prerequisites: [],
    topics: ['sustainable living', 'carbon footprint', 'waste reduction'],
    contentType: 'article',
    interactivityLevel: 'low',
    mediaRichness: 'images'
  },
  {
    id: 'sustainable-food',
    title: 'Sustainable Food Choices',
    description: 'Explore the environmental impact of different diets and food systems, and learn how to make more sustainable food choices.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 45,
    prerequisites: ['eco-lifestyle'],
    topics: ['sustainable food', 'plant-based diet', 'food waste', 'local food'],
    contentType: 'video',
    interactivityLevel: 'medium',
    mediaRichness: 'video'
  },
  {
    id: 'zero-waste',
    title: 'Zero Waste Living',
    description: 'Learn strategies for reducing waste in your daily life, from shopping habits to composting.',
    difficulty: 'intermediate',
    estimatedTimeMinutes: 50,
    prerequisites: ['eco-lifestyle'],
    topics: ['zero waste', 'plastic reduction', 'composting', 'recycling'],
    contentType: 'interactive',
    interactivityLevel: 'high',
    mediaRichness: 'interactive'
  },
  {
    id: 'eco-home',
    title: 'Creating an Eco-Friendly Home',
    description: 'Discover ways to make your home more energy-efficient, reduce water usage, and use sustainable materials.',
    difficulty: 'intermediate',
    estimatedTimeMinutes: 55,
    prerequisites: ['eco-lifestyle'],
    topics: ['eco-home', 'energy efficiency', 'water conservation', 'sustainable materials'],
    contentType: 'article',
    interactivityLevel: 'medium',
    mediaRichness: 'images'
  },
  {
    id: 'sustainable-transport',
    title: 'Sustainable Transportation',
    description: 'Explore options for reducing the environmental impact of your transportation choices.',
    difficulty: 'beginner',
    estimatedTimeMinutes: 35,
    prerequisites: ['eco-lifestyle'],
    topics: ['sustainable transport', 'public transit', 'cycling', 'electric vehicles'],
    contentType: 'video',
    interactivityLevel: 'low',
    mediaRichness: 'video'
  }
];

// Sample learning paths
export const sampleLearningPaths: LearningPath[] = [
  {
    id: 'climate-science-path',
    title: 'Climate Science Fundamentals',
    description: 'A comprehensive introduction to climate science, from basic principles to advanced modeling.',
    targetAudience: ['students', 'educators', 'general public'],
    difficulty: 'beginner',
    estimatedTimeHours: 4,
    modules: climateModules,
    skills: ['climate literacy', 'data interpretation', 'scientific reasoning'],
    outcomes: [
      'Understand the basic principles of climate science',
      'Interpret climate data and evidence',
      'Explain climate change impacts on different systems',
      'Evaluate climate models and predictions'
    ]
  },
  {
    id: 'renewable-energy-path',
    title: 'Renewable Energy Technologies',
    description: 'Explore different renewable energy technologies and their role in the energy transition.',
    targetAudience: ['students', 'professionals', 'homeowners'],
    difficulty: 'intermediate',
    estimatedTimeHours: 5,
    modules: renewableEnergyModules,
    skills: ['energy literacy', 'technology assessment', 'systems thinking'],
    outcomes: [
      'Compare different renewable energy technologies',
      'Evaluate the suitability of renewable energy for different contexts',
      'Understand energy storage solutions',
      'Explain grid integration challenges and solutions'
    ]
  },
  {
    id: 'sustainable-living-path',
    title: 'Sustainable Living Practices',
    description: 'Learn practical ways to reduce your environmental impact through everyday choices.',
    targetAudience: ['general public', 'households', 'community leaders'],
    difficulty: 'beginner',
    estimatedTimeHours: 4.5,
    modules: sustainableLivingModules,
    skills: ['sustainable decision-making', 'waste reduction', 'eco-friendly habits'],
    outcomes: [
      'Implement sustainable lifestyle practices',
      'Reduce household waste and energy consumption',
      'Make more sustainable food choices',
      'Choose eco-friendly transportation options'
    ]
  },
  {
    id: 'climate-action-path',
    title: 'Climate Action and Advocacy',
    description: 'Develop skills for effective climate action and advocacy in your community and beyond.',
    targetAudience: ['activists', 'community leaders', 'concerned citizens'],
    difficulty: 'advanced',
    estimatedTimeHours: 6,
    modules: [
      climateModules[0],
      climateModules[1],
      climateModules[2],
      {
        id: 'climate-communication',
        title: 'Effective Climate Communication',
        description: 'Learn strategies for communicating climate science and solutions to different audiences.',
        difficulty: 'intermediate',
        estimatedTimeMinutes: 60,
        prerequisites: ['climate-basics', 'climate-evidence'],
        topics: ['climate communication', 'framing', 'audience analysis'],
        contentType: 'article',
        interactivityLevel: 'medium',
        mediaRichness: 'images'
      },
      {
        id: 'climate-policy',
        title: 'Climate Policy and Governance',
        description: 'Understand climate policy mechanisms at local, national, and international levels.',
        difficulty: 'advanced',
        estimatedTimeMinutes: 75,
        prerequisites: ['climate-impacts'],
        topics: ['climate policy', 'carbon pricing', 'international agreements'],
        contentType: 'video',
        interactivityLevel: 'low',
        mediaRichness: 'video'
      },
      {
        id: 'community-action',
        title: 'Community Climate Action',
        description: 'Explore strategies for effective climate action at the community level.',
        difficulty: 'intermediate',
        estimatedTimeMinutes: 65,
        prerequisites: ['climate-communication'],
        topics: ['community action', 'grassroots organizing', 'local initiatives'],
        contentType: 'interactive',
        interactivityLevel: 'high',
        mediaRichness: 'interactive'
      }
    ],
    skills: ['climate communication', 'advocacy', 'community organizing', 'policy analysis'],
    outcomes: [
      'Communicate climate science effectively to different audiences',
      'Analyze climate policies and their potential impacts',
      'Develop community climate action plans',
      'Engage in effective climate advocacy'
    ]
  }
];

// Function to get a learning path by ID
export function getLearningPathById(pathId: string): LearningPath | undefined {
  return sampleLearningPaths.find(path => path.id === pathId);
}

// Function to get a module by ID
export function getModuleById(moduleId: string): LearningModule | undefined {
  // Search in all module collections
  const allModules = [
    ...climateModules,
    ...renewableEnergyModules,
    ...sustainableLivingModules,
    // Include modules from the climate action path that aren't in the climate modules
    ...sampleLearningPaths
      .find(path => path.id === 'climate-action-path')?.modules
      .filter(module => !climateModules.some(m => m.id === module.id)) || []
  ];
  
  return allModules.find(module => module.id === moduleId);
}

// Function to get recommended learning paths based on user interests
export function getRecommendedPaths(interests: string[]): LearningPath[] {
  // Simple recommendation algorithm based on matching interests to path topics
  return sampleLearningPaths
    .filter(path => {
      // Extract all topics from the path's modules
      const pathTopics = path.modules.flatMap(module => module.topics);
      
      // Check if any of the user's interests match the path's topics
      return interests.some(interest => 
        pathTopics.some(topic => topic.toLowerCase().includes(interest.toLowerCase()))
      );
    })
    .sort((a, b) => {
      // Sort by the number of matching topics (descending)
      const aTopics = a.modules.flatMap(module => module.topics);
      const bTopics = b.modules.flatMap(module => module.topics);
      
      const aMatches = interests.reduce((count, interest) => 
        count + aTopics.filter(topic => 
          topic.toLowerCase().includes(interest.toLowerCase())
        ).length, 0);
      
      const bMatches = interests.reduce((count, interest) => 
        count + bTopics.filter(topic => 
          topic.toLowerCase().includes(interest.toLowerCase())
        ).length, 0);
      
      return bMatches - aMatches;
    });
}

// Function to get a personalized learning path based on user preferences
export function getPersonalizedPath(
  basePathId: string,
  learningStyle: string,
  preferredDifficulty: 'beginner' | 'intermediate' | 'advanced',
  preferredMediaTypes: string[]
): LearningPath | undefined {
  const basePath = getLearningPathById(basePathId);
  
  if (!basePath) return undefined;
  
  // Create a personalized version of the path
  const personalizedPath: LearningPath = {
    ...basePath,
    id: `${basePath.id}-personalized`,
    title: `${basePath.title} (Personalized)`,
    description: `A personalized version of the ${basePath.title} learning path, adapted to your preferences.`,
    // Filter and sort modules based on user preferences
    modules: [...basePath.modules]
      // Filter by difficulty if needed
      .filter(module => {
        if (preferredDifficulty === 'beginner') {
          return module.difficulty === 'beginner';
        } else if (preferredDifficulty === 'intermediate') {
          return module.difficulty === 'beginner' || module.difficulty === 'intermediate';
        } else {
          return true; // Include all difficulties for advanced learners
        }
      })
      // Sort based on learning style and media preferences
      .sort((a, b) => {
        let aScore = 0;
        let bScore = 0;
        
        // Score based on learning style
        if (learningStyle === 'visual' && a.mediaRichness === 'video') aScore += 2;
        if (learningStyle === 'visual' && b.mediaRichness === 'video') bScore += 2;
        
        if (learningStyle === 'interactive' && a.interactivityLevel === 'high') aScore += 2;
        if (learningStyle === 'interactive' && b.interactivityLevel === 'high') bScore += 2;
        
        if (learningStyle === 'reading' && a.contentType === 'article') aScore += 2;
        if (learningStyle === 'reading' && b.contentType === 'article') bScore += 2;
        
        // Score based on preferred media types
        if (preferredMediaTypes.includes(a.mediaRichness)) aScore += 1;
        if (preferredMediaTypes.includes(b.mediaRichness)) bScore += 1;
        
        return bScore - aScore; // Higher score first
      })
  };
  
  // Update estimated time based on the new module selection
  personalizedPath.estimatedTimeHours = Math.round(
    personalizedPath.modules.reduce((total, module) => total + module.estimatedTimeMinutes, 0) / 60
  );
  
  return personalizedPath;
}