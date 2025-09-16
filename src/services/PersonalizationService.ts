/**
 * PersonalizationService.ts
 * 
 * This service handles user preferences and content recommendations
 * for the EcoLearn AI platform. It implements a simplified version of
 * a recommendation algorithm based on user preferences and learning history.
 */

// Types for user preferences and learning data
export interface UserPreferences {
  learningStyle: 'visual' | 'auditory' | 'reading' | 'kinesthetic';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  interests: string[];
  culturalContext?: string;
  accessibilityNeeds?: string[];
  language?: string;
}

export interface LearningActivity {
  moduleId: string;
  completionStatus: 'not_started' | 'in_progress' | 'completed';
  score?: number;
  timeSpent?: number; // in minutes
  lastAccessed: Date;
}

export interface UserProfile {
  userId: string;
  preferences: UserPreferences;
  learningHistory: LearningActivity[];
}

export interface ContentModule {
  id: string;
  title: string;
  description: string;
  topics: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  learningStyles: ('visual' | 'auditory' | 'reading' | 'kinesthetic')[];
  estimatedTime: number; // in minutes
  prerequisites?: string[];
}

export interface RecommendationResult {
  moduleId: string;
  score: number;
  matchReason: string;
}

class PersonalizationService {
  // Mock database of content modules
  private contentModules: ContentModule[] = [
    {
      id: 'climate-science',
      title: 'The Science of Climate Change',
      description: 'Understanding greenhouse gases, global warming, and climate systems.',
      topics: ['climate', 'science', 'greenhouse effect', 'global warming'],
      difficulty: 'beginner',
      learningStyles: ['visual', 'reading'],
      estimatedTime: 45
    },
    {
      id: 'climate-impacts',
      title: 'Climate Impacts Around the World',
      description: 'Exploring how climate change affects different regions and ecosystems.',
      topics: ['climate', 'impacts', 'ecosystems', 'regions'],
      difficulty: 'intermediate',
      learningStyles: ['visual', 'reading'],
      estimatedTime: 60,
      prerequisites: ['climate-science']
    },
    {
      id: 'climate-solutions',
      title: 'Climate Solutions and Mitigation',
      description: 'Discovering technological and policy approaches to address climate change.',
      topics: ['climate', 'solutions', 'policy', 'technology', 'mitigation'],
      difficulty: 'intermediate',
      learningStyles: ['reading', 'kinesthetic'],
      estimatedTime: 75,
      prerequisites: ['climate-science']
    },
    {
      id: 'solar-power',
      title: 'Solar Energy Technologies',
      description: 'Understanding photovoltaics, solar thermal, and implementation strategies.',
      topics: ['energy', 'solar', 'renewable', 'technology'],
      difficulty: 'intermediate',
      learningStyles: ['visual', 'reading'],
      estimatedTime: 60
    },
    {
      id: 'wind-power',
      title: 'Wind Power Systems',
      description: 'Exploring onshore and offshore wind technologies and their deployment.',
      topics: ['energy', 'wind', 'renewable', 'technology'],
      difficulty: 'intermediate',
      learningStyles: ['visual', 'auditory'],
      estimatedTime: 45
    },
    {
      id: 'energy-storage',
      title: 'Energy Storage Solutions',
      description: 'Learning about batteries, pumped hydro, and other storage technologies.',
      topics: ['energy', 'storage', 'batteries', 'technology'],
      difficulty: 'advanced',
      learningStyles: ['reading', 'kinesthetic'],
      estimatedTime: 90,
      prerequisites: ['solar-power', 'wind-power']
    },
    {
      id: 'biodiversity-basics',
      title: 'Biodiversity Fundamentals',
      description: 'Understanding ecosystems, species interactions, and biodiversity metrics.',
      topics: ['biodiversity', 'ecosystems', 'species', 'conservation'],
      difficulty: 'beginner',
      learningStyles: ['visual', 'reading'],
      estimatedTime: 50
    },
    {
      id: 'conservation-strategies',
      title: 'Conservation Approaches',
      description: 'Exploring protected areas, restoration ecology, and sustainable management.',
      topics: ['conservation', 'protected areas', 'restoration', 'management'],
      difficulty: 'intermediate',
      learningStyles: ['reading', 'kinesthetic'],
      estimatedTime: 65,
      prerequisites: ['biodiversity-basics']
    },
    {
      id: 'community-conservation',
      title: 'Community-Based Conservation',
      description: 'Learning about indigenous knowledge and community-led conservation efforts.',
      topics: ['conservation', 'community', 'indigenous', 'local knowledge'],
      difficulty: 'intermediate',
      learningStyles: ['auditory', 'kinesthetic'],
      estimatedTime: 70,
      prerequisites: ['biodiversity-basics']
    }
  ];

  /**
   * Get personalized content recommendations for a user
   * @param userProfile The user's profile including preferences and learning history
   * @param count Number of recommendations to return
   * @returns Array of recommended content modules with relevance scores
   */
  public getRecommendations(userProfile: UserProfile, count: number = 3): RecommendationResult[] {
    const recommendations: RecommendationResult[] = [];
    const completedModuleIds = userProfile.learningHistory
      .filter(activity => activity.completionStatus === 'completed')
      .map(activity => activity.moduleId);
    
    const inProgressModuleIds = userProfile.learningHistory
      .filter(activity => activity.completionStatus === 'in_progress')
      .map(activity => activity.moduleId);
    
    // First, prioritize modules that are already in progress
    for (const moduleId of inProgressModuleIds) {
      const module = this.contentModules.find(m => m.id === moduleId);
      if (module) {
        recommendations.push({
          moduleId: module.id,
          score: 100, // Highest priority
          matchReason: 'Continue your in-progress learning'
        });
      }
    }
    
    // Next, find modules where prerequisites are met
    for (const module of this.contentModules) {
      // Skip already recommended or completed modules
      if (recommendations.some(r => r.moduleId === module.id) || 
          completedModuleIds.includes(module.id) ||
          inProgressModuleIds.includes(module.id)) {
        continue;
      }
      
      // Check if prerequisites are met
      const prerequisites = module.prerequisites || [];
      const prereqsMet = prerequisites.every(prereq => completedModuleIds.includes(prereq));
      
      if (!prereqsMet) {
        continue; // Skip modules where prerequisites aren't met
      }
      
      // Calculate relevance score based on user preferences
      let score = 0;
      
      // Match on difficulty (exact match gets higher score)
      if (module.difficulty === userProfile.preferences.difficulty) {
        score += 30;
      } else if (
        (module.difficulty === 'beginner' && userProfile.preferences.difficulty === 'intermediate') ||
        (module.difficulty === 'intermediate' && userProfile.preferences.difficulty === 'advanced')
      ) {
        score += 15; // Adjacent difficulty levels get partial score
      }
      
      // Match on learning style
      if (module.learningStyles.includes(userProfile.preferences.learningStyle)) {
        score += 25;
      }
      
      // Match on interests/topics
      const interestMatches = module.topics.filter(topic => 
        userProfile.preferences.interests.some(interest => 
          topic.includes(interest) || interest.includes(topic)
        )
      );
      
      score += interestMatches.length * 10;
      
      // Add to recommendations if score is above threshold
      if (score > 20) {
        recommendations.push({
          moduleId: module.id,
          score,
          matchReason: this.generateMatchReason(module, userProfile, interestMatches)
        });
      }
    }
    
    // Sort by score (descending) and take requested count
    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, count);
  }
  
  /**
   * Generate a human-readable reason for why this content was recommended
   */
  private generateMatchReason(module: ContentModule, userProfile: UserProfile, interestMatches: string[]): string {
    if (interestMatches.length > 0) {
      return `Matches your interest in ${interestMatches.join(', ')}`;
    } else if (module.learningStyles.includes(userProfile.preferences.learningStyle)) {
      return `Matches your ${userProfile.preferences.learningStyle} learning style`;
    } else if (module.difficulty === userProfile.preferences.difficulty) {
      return `Appropriate for your ${userProfile.preferences.difficulty} skill level`;
    } else {
      return 'Recommended based on your learning path';
    }
  }
  
  /**
   * Get a content module by ID
   */
  public getModuleById(moduleId: string): ContentModule | undefined {
    return this.contentModules.find(module => module.id === moduleId);
  }
  
  /**
   * Get all available content modules
   */
  public getAllModules(): ContentModule[] {
    return [...this.contentModules];
  }
  
  /**
   * Update user preferences
   */
  public updateUserPreferences(userId: string, preferences: Partial<UserPreferences>): UserPreferences {
    // In a real app, this would update the database
    // For this prototype, we'll just return the merged preferences
    const defaultPreferences: UserPreferences = {
      learningStyle: 'visual',
      difficulty: 'beginner',
      interests: ['climate'],
      language: 'en'
    };
    
    return {
      ...defaultPreferences,
      ...preferences
    };
  }
  
  /**
   * Record a learning activity for a user
   */
  public recordActivity(userId: string, activity: Omit<LearningActivity, 'lastAccessed'>): void {
    // In a real app, this would update the database
    console.log(`Recording activity for user ${userId}:`, activity);
    // Implementation would store this in a database
  }
}

// Export as singleton
export const personalizationService = new PersonalizationService();
export default personalizationService;