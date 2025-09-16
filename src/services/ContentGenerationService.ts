/**
 * ContentGenerationService.ts
 * 
 * This service handles AI-powered content generation for the EcoLearn AI platform.
 * It provides methods for generating educational content, quizzes, and personalized
 * explanations based on user preferences and learning needs.
 * 
 * Note: In a production environment, this would connect to actual AI APIs.
 * For this prototype, we're simulating the AI responses.
 */

import { UserPreferences } from './PersonalizationService';

export interface GenerationOptions {
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  format: 'text' | 'quiz' | 'explanation';
  learningStyle?: 'visual' | 'auditory' | 'reading' | 'kinesthetic';
  culturalContext?: string;
  language?: string;
  maxLength?: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface GeneratedContent {
  content: string;
  questions?: QuizQuestion[];
  sources?: string[];
  relatedTopics?: string[];
}

class ContentGenerationService {
  /**
   * Generate educational content based on the provided options
   * @param options Content generation options
   * @returns Generated content
   */
  public async generateContent(options: GenerationOptions): Promise<GeneratedContent> {
    // In a real implementation, this would call an AI API
    // For the prototype, we'll simulate the response with a delay
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.simulateContentGeneration(options));
      }, 1500); // Simulate API delay
    });
  }
  
  /**
   * Generate a personalized explanation for a concept based on user preferences
   * @param concept The concept to explain
   * @param userPreferences User preferences to personalize the explanation
   * @returns Personalized explanation
   */
  public async generatePersonalizedExplanation(
    concept: string,
    userPreferences: UserPreferences
  ): Promise<string> {
    // In a real implementation, this would call an AI API with the user preferences
    // For the prototype, we'll simulate the response
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.simulatePersonalizedExplanation(concept, userPreferences));
      }, 1000); // Simulate API delay
    });
  }
  
  /**
   * Generate quiz questions on a specific topic
   * @param topic The topic for the quiz
   * @param difficulty The difficulty level
   * @param count Number of questions to generate
   * @returns Array of quiz questions
   */
  public async generateQuiz(
    topic: string,
    difficulty: 'beginner' | 'intermediate' | 'advanced',
    count: number = 3
  ): Promise<QuizQuestion[]> {
    // In a real implementation, this would call an AI API
    // For the prototype, we'll simulate the response
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.simulateQuizGeneration(topic, difficulty, count));
      }, 1200); // Simulate API delay
    });
  }
  
  /**
   * Simulate content generation based on options
   * @param options Content generation options
   * @returns Simulated generated content
   */
  private simulateContentGeneration(options: GenerationOptions): GeneratedContent {
    // This is a simplified simulation for the prototype
    // In a real implementation, this would be replaced with actual AI API calls
    
    let content = '';
    let questions: QuizQuestion[] = [];
    const sources = [
      'IPCC Sixth Assessment Report',
      'NASA Global Climate Change',
      'National Geographic',
      'Nature Climate Change Journal'
    ];
    const relatedTopics = [
      'Carbon Sequestration',
      'Renewable Energy Transition',
      'Climate Policy',
      'Sustainable Development Goals'
    ];
    
    // Generate different content based on the topic and format
    switch (options.topic.toLowerCase()) {
      case 'climate change':
      case 'global warming':
      case 'climate':
        if (options.format === 'text') {
          content = this.generateClimateChangeContent(options.difficulty, options.learningStyle);
        } else if (options.format === 'quiz') {
          questions = this.simulateQuizGeneration('climate change', options.difficulty, 3);
          content = 'Test your knowledge on climate change with these questions.';
        } else {
          content = 'Climate change refers to long-term shifts in temperatures and weather patterns. ' +
            'These shifts may be natural, but since the 1800s, human activities have been the main driver ' +
            'of climate change, primarily due to the burning of fossil fuels like coal, oil, and gas, ' +
            'which produces heat-trapping gases.';
        }
        break;
        
      case 'renewable energy':
      case 'clean energy':
      case 'energy':
        if (options.format === 'text') {
          content = this.generateRenewableEnergyContent(options.difficulty, options.learningStyle);
        } else if (options.format === 'quiz') {
          questions = this.simulateQuizGeneration('renewable energy', options.difficulty, 3);
          content = 'Test your knowledge on renewable energy with these questions.';
        } else {
          content = 'Renewable energy is energy derived from natural sources that are replenished ' +
            'at a higher rate than they are consumed. Common types include solar, wind, hydro, ' +
            'geothermal, and biomass energy. Renewable energy is crucial for reducing carbon emissions ' +
            'and mitigating climate change.';
        }
        break;
        
      case 'biodiversity':
      case 'conservation':
      case 'ecosystems':
        if (options.format === 'text') {
          content = this.generateBiodiversityContent(options.difficulty, options.learningStyle);
        } else if (options.format === 'quiz') {
          questions = this.simulateQuizGeneration('biodiversity', options.difficulty, 3);
          content = 'Test your knowledge on biodiversity with these questions.';
        } else {
          content = 'Biodiversity refers to the variety of life on Earth at all its levels, from genes ' +
            'to ecosystems, and the ecological and evolutionary processes that sustain it. ' +
            'Conservation efforts aim to protect biodiversity from threats like habitat loss, ' +
            'climate change, pollution, and overexploitation.';
        }
        break;
        
      default:
        content = `Content about ${options.topic} is being developed. Please check back later.`;
    }
    
    return {
      content,
      questions: questions.length > 0 ? questions : undefined,
      sources,
      relatedTopics
    };
  }
  
  /**
   * Generate climate change content based on difficulty and learning style
   */
  private generateClimateChangeContent(difficulty: string, learningStyle?: string): string {
    if (difficulty === 'beginner') {
      if (learningStyle === 'visual') {
        return 'Climate change is altering our planet. Imagine a greenhouse that traps heat - ' +
          'that\'s what\'s happening to Earth because of gases we release into the atmosphere. ' +
          'These gases come from burning fossil fuels like coal and oil. ' +
          'This is causing temperatures to rise, ice to melt, and weather patterns to change. ' +
          'The good news is that we can help by using renewable energy, recycling, ' +
          'and making sustainable choices in our daily lives.';
      } else {
        return 'Climate change is a long-term change in the average weather patterns that have ' +
          'come to define Earth\'s local, regional and global climates. These changes have a ' +
          'broad range of observed effects that are synonymous with the term. ' +
          'Human activities, particularly the burning of fossil fuels, are releasing carbon dioxide ' +
          'and other greenhouse gases into the atmosphere, causing the Earth to warm faster than ' +
          'it has in the past. This warming is leading to changes in rainfall patterns, ' +
          'more extreme weather events, and rising sea levels.';
      }
    } else if (difficulty === 'intermediate') {
      return 'Climate change is driven by the enhanced greenhouse effect, where gases like CO₂, ' +
        'methane, and nitrous oxide trap heat in the atmosphere. Since the Industrial Revolution, ' +
        'human activities have increased atmospheric CO₂ by over 45%, primarily from fossil fuel ' +
        'combustion and land-use changes. This has led to a global temperature increase of approximately ' +
        '1.1°C above pre-industrial levels. Consequences include sea level rise, ocean acidification, ' +
        'intensified weather extremes, and ecosystem disruption. Mitigation strategies involve ' +
        'transitioning to renewable energy, improving energy efficiency, and enhancing carbon sinks ' +
        'through reforestation and soil management.';
    } else { // advanced
      return 'Anthropogenic climate change represents a complex perturbation of the Earth system, ' +
        'characterized by radiative forcing primarily driven by greenhouse gas emissions. ' +
        'Current atmospheric CO₂ concentrations exceed 410 ppm, a level unprecedented in at least ' +
        '800,000 years. The resultant positive radiative forcing has cascading effects through ' +
        'climate feedback mechanisms, including water vapor amplification, ice-albedo feedback, ' +
        'and potential carbon cycle feedbacks from permafrost thaw and reduced ocean carbon uptake. ' +
        'Climate sensitivity estimates suggest an equilibrium warming of 2.5-4°C for CO₂ doubling, ' +
        'though uncertainty remains in cloud feedback processes. Mitigation pathways compatible with ' +
        'the Paris Agreement\'s 1.5°C target require net-zero emissions by mid-century and likely ' +
        'necessitate negative emission technologies such as BECCS and direct air capture, raising ' +
        'questions of technological feasibility, economic implications, and intergenerational equity.';
    }
  }
  
  /**
   * Generate renewable energy content based on difficulty and learning style
   */
  private generateRenewableEnergyContent(difficulty: string, learningStyle?: string): string {
    if (difficulty === 'beginner') {
      if (learningStyle === 'visual') {
        return 'Renewable energy comes from sources that won\'t run out, like sunshine, wind, and water. ' +
          'Unlike coal or oil, these energy sources are clean and don\'t harm our planet. ' +
          'Solar panels capture sunlight and turn it into electricity. Wind turbines spin in the breeze ' +
          'to generate power. Hydropower plants use flowing water to create energy. ' +
          'These renewable sources help us fight climate change by reducing pollution.';
      } else {
        return 'Renewable energy is collected from resources that are naturally replenished on a human timescale. ' +
          'The major types include solar energy (from the sun), wind energy, hydropower (from flowing water), ' +
          'geothermal energy (from the Earth\'s heat), and biomass (from plants). ' +
          'Unlike fossil fuels, renewable energy sources don\'t produce significant amounts of greenhouse gases ' +
          'and other pollutants. They play a crucial role in reducing carbon emissions and combating climate change.';
      }
    } else if (difficulty === 'intermediate') {
      return 'Renewable energy technologies harness natural processes to generate electricity, heat, and fuel. ' +
        'Photovoltaic cells convert photons to electricity through the photoelectric effect, while ' +
        'concentrated solar power uses mirrors to focus sunlight for thermal generation. Modern wind turbines ' +
        'utilize lift forces on aerodynamically designed blades to achieve efficiencies of 35-45%. ' +
        'Hydropower systems convert potential energy of elevated water into kinetic energy through turbines. ' +
        'Geothermal plants extract heat from underground reservoirs, and biomass systems utilize organic matter ' +
        'through direct combustion, gasification, or biochemical conversion. Grid integration challenges include ' +
        'intermittency, storage requirements, and transmission infrastructure needs.';
    } else { // advanced
      return 'The transition to renewable energy systems necessitates a comprehensive reconfiguration of energy ' +
        'infrastructure, encompassing generation, transmission, distribution, and storage paradigms. ' +
        'Advanced photovoltaic technologies, including multi-junction cells, perovskites, and quantum dot systems, ' +
        'are approaching theoretical efficiency limits. Wind energy optimization now incorporates computational ' +
        'fluid dynamics for turbine placement, while offshore floating platforms enable deployment in deeper waters. ' +
        'Grid stability with high renewable penetration requires sophisticated forecasting algorithms, demand ' +
        'response mechanisms, and multi-scale storage solutions ranging from millisecond frequency regulation ' +
        'to seasonal storage. Sector coupling between electricity, heating, transportation, and industrial ' +
        'processes offers pathways for system-wide decarbonization through power-to-X technologies, electrification, ' +
        'and green hydrogen integration.';
    }
  }
  
  /**
   * Generate biodiversity content based on difficulty and learning style
   */
  private generateBiodiversityContent(difficulty: string, learningStyle?: string): string {
    if (difficulty === 'beginner') {
      if (learningStyle === 'visual') {
        return 'Biodiversity is the amazing variety of life on Earth. It includes all the different plants, ' +
          'animals, fungi, and even tiny microorganisms. Think of a rainforest with colorful birds, ' +
          'exotic flowers, and countless insects - that\'s biodiversity in action! ' +
          'Each species plays an important role in its ecosystem, like pieces of a puzzle. ' +
          'When we lose species to extinction, it\'s like removing pieces from the puzzle, ' +
          'which can make the whole picture fall apart.';
      } else {
        return 'Biodiversity refers to the variety of living species on Earth, including plants, animals, ' +
          'bacteria, and fungi. It also includes the genetic differences within each species and the ' +
          'ecosystems that house them. Biodiversity is important for maintaining the health and balance ' +
          'of ecosystems, providing resources like food and medicine, and supporting services like ' +
          'pollination and water purification. Unfortunately, human activities such as habitat destruction, ' +
          'pollution, and climate change are causing biodiversity loss at an alarming rate.';
      }
    } else if (difficulty === 'intermediate') {
      return 'Biodiversity encompasses the variability among living organisms across terrestrial, marine, ' +
        'and aquatic ecosystems. It functions at genetic, species, and ecosystem levels, with each ' +
        'dimension contributing to ecological resilience. Current extinction rates exceed background ' +
        'rates by 100-1000 times, constituting a sixth mass extinction event. Primary drivers include ' +
        'habitat conversion, climate change, invasive species, overexploitation, and pollution. ' +
        'Conservation strategies employ protected area networks, ecological restoration, ex-situ ' +
        'conservation, and sustainable resource management. Ecosystem services provided by biodiversity ' +
        'include provisioning (food, materials), regulating (climate, disease), supporting (nutrient cycling), ' +
        'and cultural services, with an estimated global value exceeding $125 trillion annually.';
    } else { // advanced
      return 'Biodiversity maintenance involves complex interactions between evolutionary processes and ' +
        'ecological dynamics across spatiotemporal scales. Metacommunity theory elucidates how local ' +
        'community assembly is influenced by dispersal limitations, environmental filtering, and ' +
        'biotic interactions within a regional species pool. Functional diversity metrics, including ' +
        'functional richness, evenness, and divergence, often correlate more strongly with ecosystem ' +
        'processes than taxonomic diversity alone. Phylogenetic diversity conservation prioritizes ' +
        'evolutionary distinctiveness and genetic potential for adaptation to environmental change. ' +
        'Novel ecosystems emerging from anthropogenic pressures may maintain certain ecosystem functions ' +
        'despite altered species compositions, challenging traditional restoration paradigms. ' +
        'Conservation triage approaches incorporate systematic vulnerability assessments, evolutionary ' +
        'potential, and ecosystem service valuation to optimize resource allocation amid competing priorities ' +
        'and irreversible biodiversity loss.';
    }
  }
  
  /**
   * Simulate personalized explanation generation
   * @param concept The concept to explain
   * @param userPreferences User preferences
   * @returns Personalized explanation
   */
  private simulatePersonalizedExplanation(concept: string, userPreferences: UserPreferences): string {
    // In a real implementation, this would use an AI API to generate a truly personalized explanation
    // For the prototype, we'll just adapt based on learning style and difficulty
    
    const { learningStyle, difficulty } = userPreferences;
    
    // Simplified concept matching
    if (concept.toLowerCase().includes('climate')) {
      return this.generateClimateChangeContent(difficulty, learningStyle);
    } else if (concept.toLowerCase().includes('energy') || concept.toLowerCase().includes('renewable')) {
      return this.generateRenewableEnergyContent(difficulty, learningStyle);
    } else if (concept.toLowerCase().includes('biodiversity') || concept.toLowerCase().includes('conservation')) {
      return this.generateBiodiversityContent(difficulty, learningStyle);
    } else {
      // Generic response for other concepts
      return `${concept} is an important topic in environmental science. ` +
        `Based on your ${learningStyle} learning style and ${difficulty} level, ` +
        `we would provide a personalized explanation here. In a full implementation, ` +
        `this would be generated by an AI model trained on environmental education content.`;
    }
  }
  
  /**
   * Simulate quiz generation
   * @param topic The topic for the quiz
   * @param difficulty The difficulty level
   * @param count Number of questions to generate
   * @returns Array of quiz questions
   */
  private simulateQuizGeneration(
    topic: string,
    difficulty: 'beginner' | 'intermediate' | 'advanced',
    count: number
  ): QuizQuestion[] {
    // In a real implementation, this would use an AI API to generate questions
    // For the prototype, we'll use predefined questions based on topic and difficulty
    
    const allQuestions: Record<string, Record<string, QuizQuestion[]>> = {
      'climate change': {
        'beginner': [
          {
            question: 'What is the main cause of current climate change?',
            options: [
              'Changes in the Earth\'s orbit',
              'Increased solar activity',
              'Human activities like burning fossil fuels',
              'Natural climate cycles'
            ],
            correctAnswer: 2,
            explanation: 'While natural factors can influence climate, the current rapid warming is primarily caused by human activities, especially the burning of fossil fuels which releases greenhouse gases.'
          },
          {
            question: 'Which of these is NOT a greenhouse gas?',
            options: [
              'Carbon dioxide (CO₂)',
              'Methane (CH₄)',
              'Nitrogen (N₂)',
              'Water vapor (H₂O)'
            ],
            correctAnswer: 2,
            explanation: 'Nitrogen makes up about 78% of our atmosphere but is not a greenhouse gas. The main greenhouse gases are carbon dioxide, methane, nitrous oxide, and water vapor.'
          },
          {
            question: 'What is the greenhouse effect?',
            options: [
              'The warming of Earth due to gases trapping heat in the atmosphere',
              'The cooling of Earth due to reflection of sunlight by clouds',
              'The effect of growing plants in greenhouses',
              'The warming caused by urban heat islands'
            ],
            correctAnswer: 0,
            explanation: 'The greenhouse effect is a natural process where greenhouse gases in the atmosphere trap heat, keeping Earth warm enough to support life. Human activities have enhanced this effect, leading to global warming.'
          },
          {
            question: 'Which of the following is an observed effect of climate change?',
            options: [
              'Decreasing global sea levels',
              'Cooling of the deep ocean',
              'Increasing frequency of extreme weather events',
              'Expansion of Arctic sea ice'
            ],
            correctAnswer: 2,
            explanation: 'Climate change is leading to more frequent and intense extreme weather events, including heat waves, droughts, floods, and storms.'
          }
        ],
        'intermediate': [
          {
            question: 'By approximately how much has the global average temperature risen since pre-industrial times?',
            options: ['0.5°C', '1.1°C', '2.0°C', '3.5°C'],
            correctAnswer: 1,
            explanation: 'According to the IPCC, global average temperature has risen by about 1.1°C since pre-industrial times (1850-1900).'
          },
          {
            question: 'Which sector contributes the largest share of global greenhouse gas emissions?',
            options: [
              'Transportation',
              'Buildings',
              'Energy production and use',
              'Agriculture and land use'
            ],
            correctAnswer: 2,
            explanation: 'Energy production and use (including electricity, heat, and transportation fuels) accounts for approximately 73% of global greenhouse gas emissions.'
          },
          {
            question: 'What is a carbon sink?',
            options: [
              'A technology that captures carbon from the atmosphere',
              'A natural reservoir that absorbs and stores carbon',
              'A tax on carbon emissions',
              'A measurement of carbon footprint'
            ],
            correctAnswer: 1,
            explanation: 'Carbon sinks are natural systems that absorb and store carbon dioxide from the atmosphere. Major carbon sinks include forests, oceans, and soil.'
          },
          {
            question: 'What is the Paris Agreement\'s long-term temperature goal?',
            options: [
              'Limit warming to 1.5°C above pre-industrial levels',
              'Limit warming to well below 2°C above pre-industrial levels, pursuing efforts to limit to 1.5°C',
              'Limit warming to 2°C above pre-industrial levels',
              'Limit warming to 3°C above pre-industrial levels'
            ],
            correctAnswer: 1,
            explanation: 'The Paris Agreement aims to limit global warming to well below 2°C above pre-industrial levels, while pursuing efforts to limit the temperature increase to 1.5°C.'
          }
        ],
        'advanced': [
          {
            question: 'Which of the following is a positive climate feedback mechanism?',
            options: [
              'Increased cloud cover reflecting more sunlight',
              'Permafrost thaw releasing methane',
              'Enhanced rock weathering absorbing CO₂',
              'Increased plant growth absorbing more CO₂'
            ],
            correctAnswer: 1,
            explanation: 'Permafrost thaw is a positive feedback mechanism because as permafrost melts due to warming, it releases methane (a potent greenhouse gas), which causes more warming, creating a self-reinforcing cycle.'
          },
          {
            question: 'What is the approximate atmospheric CO₂ concentration today compared to pre-industrial levels?',
            options: [
              '280 ppm pre-industrial vs. 350 ppm today',
              '280 ppm pre-industrial vs. 410+ ppm today',
              '350 ppm pre-industrial vs. 450 ppm today',
              '180 ppm pre-industrial vs. 280 ppm today'
            ],
            correctAnswer: 1,
            explanation: 'Pre-industrial atmospheric CO₂ concentration was about 280 parts per million (ppm). Today, it exceeds 410 ppm, representing an increase of over 45%.'
          },
          {
            question: 'Which of the following best describes climate sensitivity?',
            options: [
              'The rate at which climate changes over time',
              'The temperature change resulting from a doubling of atmospheric CO₂',
              'The sensitivity of ecosystems to climate change',
              'The public\'s awareness of climate issues'
            ],
            correctAnswer: 1,
            explanation: 'Climate sensitivity refers to the amount of global surface warming that will occur in response to a doubling of atmospheric CO₂ concentrations. Current estimates suggest a likely range of 2.5-4°C.'
          },
          {
            question: 'What is a tipping point in the climate system?',
            options: [
              'The point at which emissions begin to decrease',
              'A threshold beyond which large and potentially irreversible changes occur',
              'The temperature at which ice begins to melt',
              'The point at which renewable energy becomes cheaper than fossil fuels'
            ],
            correctAnswer: 1,
            explanation: 'A tipping point is a threshold beyond which a system reorganizes, often abruptly and irreversibly. Climate tipping points include Amazon dieback, West Antarctic ice sheet collapse, and thermohaline circulation shutdown.'
          }
        ]
      },
      'renewable energy': {
        'beginner': [
          {
            question: 'Which of the following is NOT a renewable energy source?',
            options: ['Solar', 'Wind', 'Natural gas', 'Hydropower'],
            correctAnswer: 2,
            explanation: 'Natural gas is a fossil fuel formed from ancient organic matter and is non-renewable. Solar, wind, and hydropower are all renewable energy sources.'
          },
          {
            question: 'What is the primary advantage of renewable energy over fossil fuels?',
            options: [
              'Renewable energy is always cheaper',
              'Renewable energy produces little to no greenhouse gas emissions during operation',
              'Renewable energy works better in cold climates',
              'Renewable energy requires less land'
            ],
            correctAnswer: 1,
            explanation: 'While costs vary, the primary advantage of renewable energy is environmental: it produces little to no greenhouse gas emissions during operation, unlike fossil fuels.'
          },
          {
            question: 'Which renewable energy source uses the Earth\'s internal heat?',
            options: ['Solar power', 'Wind power', 'Geothermal energy', 'Tidal power'],
            correctAnswer: 2,
            explanation: 'Geothermal energy harnesses heat from within the Earth, typically from hot water or steam reservoirs below the surface.'
          },
          {
            question: 'What do photovoltaic (PV) cells convert into electricity?',
            options: ['Wind', 'Sunlight', 'Water', 'Heat'],
            correctAnswer: 1,
            explanation: 'Photovoltaic cells, commonly known as solar cells, convert sunlight directly into electricity through the photovoltaic effect.'
          }
        ],
        'intermediate': [
          {
            question: 'Which factor does NOT affect the efficiency of a solar panel?',
            options: ['Temperature', 'Shading', 'Panel orientation', 'The color of the building it\'s mounted on'],
            correctAnswer: 3,
            explanation: 'The color of the building doesn\'t affect solar panel efficiency. However, temperature, shading, and panel orientation all significantly impact performance.'
          },
          {
            question: 'What is the main challenge with integrating large amounts of wind and solar power into the electrical grid?',
            options: [
              'They produce too much electricity',
              'Their intermittent nature requires grid flexibility or storage',
              'They operate at a different voltage',
              'They are too expensive'
            ],
            correctAnswer: 1,
            explanation: 'The intermittent nature of wind and solar power (they only generate when the wind blows or sun shines) creates challenges for grid management, requiring flexibility, storage, or backup generation.'
          },
          {
            question: 'Which renewable energy technology has the highest capacity factor?',
            options: ['Solar PV', 'Wind power', 'Geothermal power', 'Wave power'],
            correctAnswer: 2,
            explanation: 'Geothermal power plants typically have the highest capacity factors among renewables (often 70-90%), meaning they produce close to their maximum potential output most of the time.'
          },
          {
            question: 'What is pumped hydro storage used for in renewable energy systems?',
            options: [
              'Filtering water for hydropower plants',
              'Increasing water pressure for more efficient turbines',
              'Storing energy by pumping water uphill when excess electricity is available',
              'Cooling solar panels to improve efficiency'
            ],
            correctAnswer: 2,
            explanation: 'Pumped hydro storage is a form of energy storage that uses excess electricity to pump water to a higher elevation, then releases it through turbines to generate electricity when needed.'
          }
        ],
        'advanced': [
          {
            question: 'Which of the following best describes the "duck curve" in electricity markets with high solar penetration?',
            options: [
              'The U-shaped daily pattern of electricity demand',
              'The curve showing declining costs of solar technology',
              'The shape of net load during the day, with low demand midday and steep ramping in the evening',
              'The relationship between solar panel angle and efficiency'
            ],
            correctAnswer: 2,
            explanation: 'The "duck curve" refers to the shape of net load (demand minus solar generation) during the day in grids with high solar penetration. It shows low net load during midday when solar production is high, followed by steep ramping in the evening as solar production decreases while demand increases.'
          },
          {
            question: 'What is the theoretical maximum efficiency of a single-junction silicon solar cell under standard test conditions?',
            options: ['15%', '33%', '50%', '100%'],
            correctAnswer: 1,
            explanation: 'The Shockley-Queisser limit establishes a theoretical maximum efficiency of about 33% for single-junction silicon solar cells under standard conditions, due to spectrum losses, recombination, and other factors.'
          },
          {
            question: 'Which of the following is NOT a method of producing hydrogen from renewable energy?',
            options: [
              'Electrolysis using renewable electricity',
              'Steam methane reforming of natural gas',
              'High-temperature electrolysis using concentrated solar power',
              'Photoelectrochemical water splitting'
            ],
            correctAnswer: 1,
            explanation: 'Steam methane reforming uses natural gas (a fossil fuel) as the feedstock, making it non-renewable. The other options all use renewable energy to produce hydrogen.'
          },
          {
            question: 'What is the primary advantage of a vertical axis wind turbine (VAWT) compared to a horizontal axis wind turbine (HAWT)?',
            options: [
              'Higher efficiency in steady winds',
              'Better performance in turbulent and changing wind directions',
              'Larger maximum size potential',
              'Lower manufacturing costs for large-scale deployment'
            ],
            correctAnswer: 1,
            explanation: 'Vertical axis wind turbines can capture wind from any direction without needing to reorient, making them better suited for turbulent urban environments with frequently changing wind directions. However, they typically have lower efficiency than HAWTs in steady wind conditions.'
          }
        ]
      },
      'biodiversity': {
        'beginner': [
          {
            question: 'What is biodiversity?',
            options: [
              'The study of human life',
              'The variety of life on Earth',
              'The process of evolution',
              'The classification of species'
            ],
            correctAnswer: 1,
            explanation: 'Biodiversity refers to the variety of life on Earth at all levels, from genes to ecosystems, including the processes that maintain it.'
          },
          {
            question: 'Which of the following is NOT a major threat to biodiversity?',
            options: [
              'Habitat loss',
              'Climate change',
              'Reforestation',
              'Invasive species'
            ],
            correctAnswer: 2,
            explanation: 'Reforestation (planting trees in areas that have been deforested) actually helps biodiversity by restoring habitat. The other options are all major threats to biodiversity.'
          },
          {
            question: 'What is an ecosystem service?',
            options: [
              'A company that cleans up ecosystems',
              'The process of ecosystem restoration',
              'A benefit that humans receive from ecosystems',
              'The management of national parks'
            ],
            correctAnswer: 2,
            explanation: 'Ecosystem services are the benefits that humans receive from ecosystems, such as clean water, pollination of crops, climate regulation, and recreational opportunities.'
          },
          {
            question: 'Which ecosystem is estimated to contain the highest biodiversity?',
            options: ['Desert', 'Tundra', 'Tropical rainforest', 'Open ocean'],
            correctAnswer: 2,
            explanation: 'Tropical rainforests are estimated to contain over half of the world\'s plant and animal species, despite covering less than 7% of Earth\'s land surface.'
          }
        ],
        'intermediate': [
          {
            question: 'What is the IUCN Red List?',
            options: [
              'A list of invasive species',
              'A catalog of extinct species',
              'A global inventory of the conservation status of species',
              'A list of protected areas'
            ],
            correctAnswer: 2,
            explanation: 'The IUCN (International Union for Conservation of Nature) Red List is the world\'s most comprehensive inventory of the global conservation status of plant and animal species, categorizing them by extinction risk.'
          },
          {
            question: 'Which of the following is an example of ex-situ conservation?',
            options: [
              'Creating a national park',
              'Establishing a seed bank',
              'Implementing sustainable fishing practices',
              'Restoring a degraded wetland'
            ],
            correctAnswer: 1,
            explanation: 'Ex-situ conservation involves protecting species outside their natural habitats, such as in seed banks, botanical gardens, zoos, and aquariums. The other options are examples of in-situ conservation.'
          },
          {
            question: 'What is a biodiversity hotspot?',
            options: [
              'Any area with high species richness',
              'A region with high biodiversity that is under threat',
              'A location where new species are evolving rapidly',
              'An area where invasive species have been successfully removed'
            ],
            correctAnswer: 1,
            explanation: 'A biodiversity hotspot is a biogeographic region with significant levels of biodiversity that is threatened with destruction. To qualify, a region must contain at least 1,500 species of vascular plants as endemics and have lost at least 70% of its original habitat.'
          },
          {
            question: 'What is the relationship between biodiversity and ecosystem resilience?',
            options: [
              'They are unrelated',
              'Higher biodiversity typically leads to lower resilience',
              'Higher biodiversity typically leads to greater resilience',
              'The relationship varies too much to generalize'
            ],
            correctAnswer: 2,
            explanation: 'Higher biodiversity typically leads to greater ecosystem resilience (the ability to recover from disturbances) because more diverse systems have functional redundancy - multiple species can perform similar ecological roles.'
          }
        ],
        'advanced': [
          {
            question: 'Which of the following best describes the concept of functional diversity?',
            options: [
              'The number of different species in an ecosystem',
              'The genetic diversity within a species',
              'The range of functional traits and ecological roles in a community',
              'The diversity of ecosystem types in a landscape'
            ],
            correctAnswer: 2,
            explanation: 'Functional diversity refers to the range, value, and distribution of functional traits (characteristics that influence ecosystem processes or species\'s responses to environmental conditions) in a community. It focuses on what organisms do in an ecosystem rather than their taxonomic identity.'
          },
          {
            question: 'What is the intermediate disturbance hypothesis?',
            options: [
              'Biodiversity is highest in areas with moderate levels of natural disturbance',
              'Ecosystem productivity peaks at intermediate levels of biodiversity',
              'Species evolve most rapidly under intermediate levels of selection pressure',
              'Conservation efforts are most effective at intermediate spatial scales'
            ],
            correctAnswer: 0,
            explanation: 'The intermediate disturbance hypothesis suggests that biodiversity is highest in communities experiencing moderate levels of disturbance. At low disturbance, competitive exclusion reduces diversity; at high disturbance, only stress-tolerant species survive.'
          },
          {
            question: 'Which concept refers to the unique evolutionary history represented by a species or group?',
            options: [
              'Phylogenetic diversity',
              'Functional redundancy',
              'Beta diversity',
              'Ecosystem services'
            ],
            correctAnswer: 0,
            explanation: 'Phylogenetic diversity measures the evolutionary history represented by a set of species. It considers the branching pattern of the evolutionary tree, with more distantly related species contributing more to phylogenetic diversity.'
          },
          {
            question: 'What is defaunation?',
            options: [
              'The process of removing invasive plant species',
              'The global, human-caused loss of animal species and decline in animal populations',
              'The natural extinction of species during evolutionary time',
              'The removal of domestic animals from protected areas'
            ],
            correctAnswer: 1,
            explanation: 'Defaunation refers to the human-caused loss of animal species and populations, as well as local declines in abundance. It\'s considered the animal equivalent of deforestation and is a significant component of the current biodiversity crisis.'
          }
        ]
      }
    };
    
    // Default to climate change if topic doesn't match
    let topicKey = 'climate change';
    if (topic.toLowerCase().includes('energy') || topic.toLowerCase().includes('renewable')) {
      topicKey = 'renewable energy';
    } else if (topic.toLowerCase().includes('biodiversity') || topic.toLowerCase().includes('conservation')) {
      topicKey = 'biodiversity';
    }
    
    // Get questions for the specified topic and difficulty
    const questions = allQuestions[topicKey][difficulty] || allQuestions[topicKey]['beginner'];
    
    // Return the requested number of questions (or all available if fewer)
    return questions.slice(0, Math.min(count, questions.length));
  }
}

// Export as singleton
export const contentGenerationService = new ContentGenerationService();
export default contentGenerationService;