import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getRecommendedPaths } from '../data/SampleLearningPaths';

const ProfilePage: React.FC = () => {
  // Mock user data for the prototype
  const [userData, setUserData] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    joinDate: 'January 15, 2023',
    interests: ['climate change', 'renewable energy', 'sustainable living'],
    completedModules: 7,
    inProgressModules: 3,
    totalPoints: 1250,
    badges: [
      { id: 'climate-starter', name: 'Climate Science Starter', icon: '🌍' },
      { id: 'renewable-explorer', name: 'Renewable Energy Explorer', icon: '⚡' },
      { id: 'quiz-master', name: 'Quiz Master', icon: '🏆' },
    ],
    learningStyle: 'visual',
    preferredDifficulty: 'intermediate' as const,
    preferredMediaTypes: ['video', 'interactive']
  });

  // Get recommended paths based on user interests
  const recommendedPaths = getRecommendedPaths(userData.interests);

  // Handle interest removal
  const removeInterest = (interest: string) => {
    setUserData({
      ...userData,
      interests: userData.interests.filter(item => item !== interest)
    });
  };

  // Handle adding a new interest
  const [newInterest, setNewInterest] = useState('');
  const addInterest = () => {
    if (newInterest.trim() && !userData.interests.includes(newInterest.trim())) {
      setUserData({
        ...userData,
        interests: [...userData.interests, newInterest.trim()]
      });
      setNewInterest('');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-green-700">My Profile</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* User Info Card */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-4xl font-bold">
                {userData.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            
            <h2 className="text-xl font-semibold text-center mb-4">{userData.name}</h2>
            
            <div className="space-y-3 text-gray-600">
              <p><span className="font-medium">Email:</span> {userData.email}</p>
              <p><span className="font-medium">Joined:</span> {userData.joinDate}</p>
              <p><span className="font-medium">Learning Style:</span> {userData.learningStyle.charAt(0).toUpperCase() + userData.learningStyle.slice(1)}</p>
              <p><span className="font-medium">Preferred Difficulty:</span> {userData.preferredDifficulty.charAt(0).toUpperCase() + userData.preferredDifficulty.slice(1)}</p>
            </div>
            
            <div className="mt-6">
              <Link 
                to="/settings" 
                className="block w-full text-center py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-300"
              >
                Edit Profile & Settings
              </Link>
            </div>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="md:col-span-2 space-y-8">
          {/* Progress Section */}
          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Learning Progress</h2>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-700">{userData.completedModules}</p>
                <p className="text-sm text-gray-600">Completed Modules</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-700">{userData.inProgressModules}</p>
                <p className="text-sm text-gray-600">In Progress</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-700">{userData.totalPoints}</p>
                <p className="text-sm text-gray-600">Total Points</p>
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">Current Progress</h3>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-green-600 h-4 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">65% complete in current learning path</p>
            </div>
            
            <Link 
              to="/learning-path" 
              className="text-green-600 hover:text-green-800 font-medium inline-flex items-center"
            >
              Continue Learning
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </section>
          
          {/* Badges Section */}
          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Earned Badges</h2>
            
            <div className="grid grid-cols-3 gap-4">
              {userData.badges.map(badge => (
                <div key={badge.id} className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <p className="font-medium text-green-700">{badge.name}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* Interests Section */}
          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-700">My Interests</h2>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {userData.interests.map(interest => (
                <div key={interest} className="bg-green-100 text-green-800 px-3 py-1 rounded-full flex items-center">
                  <span>{interest}</span>
                  <button 
                    onClick={() => removeInterest(interest)}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            
            <div className="flex">
              <input
                type="text"
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                placeholder="Add a new interest"
                className="flex-grow p-2 border border-gray-300 rounded-l-md focus:ring-green-500 focus:border-green-500"
              />
              <button
                onClick={addInterest}
                className="bg-green-600 text-white px-4 rounded-r-md hover:bg-green-700 transition duration-300"
              >
                Add
              </button>
            </div>
          </section>
          
          {/* Recommended Paths */}
          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Recommended for You</h2>
            
            <div className="space-y-4">
              {recommendedPaths.slice(0, 3).map(path => (
                <div key={path.id} className="border border-gray-200 rounded-lg p-4 hover:bg-green-50 transition duration-300">
                  <h3 className="font-medium text-lg text-green-700">{path.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{path.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{path.estimatedTimeHours} hours • {path.difficulty}</span>
                    <Link 
                      to={`/learning-path?id=${path.id}`}
                      className="text-green-600 hover:text-green-800 font-medium text-sm"
                    >
                      View Path
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;