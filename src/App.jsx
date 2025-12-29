import React, { useState } from 'react';
import { Code, Zap, Network, MessageSquare, Database, FileText, Calendar } from 'lucide-react';

const MCPvsAPIDemo = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [mcpStep, setMcpStep] = useState(0);
  const [mcpMessages, setMcpMessages] = useState([]);
  const [userInput, setUserInput] = useState('');

  // Simulate API call
  const callAPI = async () => {
    setApiLoading(true);
    setApiResponse(null);

    // Simulating a weather API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setApiResponse({
      temperature: 72,
      condition: "Sunny",
      humidity: 45,
      windSpeed: 8
    });
    setApiLoading(false);
  };

  // Simulate MCP interaction
  const mcpInteraction = async (step) => {
    const steps = [
      {
        user: "What's the weather like?",
        mcp: "I'll check the weather for you. I can access weather data, your calendar, and your location preferences.",
        tools: ["weather_api", "calendar", "user_preferences"]
      },
      {
        user: "Should I plan outdoor activities?",
        mcp: "Let me check your calendar and the weather forecast. You have a free afternoon, and it'll be sunny at 72°F. Perfect for outdoor activities!",
        tools: ["weather_api", "calendar", "user_preferences"],
        data: {
          calendar: "Free from 2-6 PM",
          weather: "Sunny, 72°F",
          recommendation: "Great day for outdoor activities"
        }
      }
    ];

    if (step < steps.length) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setMcpMessages(prev => [...prev, steps[step]]);
      setMcpStep(step + 1);
    }
  };

  const resetMCP = () => {
    setMcpMessages([]);
    setMcpStep(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">MCP vs API</h1>
        <p className="text-gray-600 mb-8">Understanding the Fundamental Differences</p>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 rounded-lg font-medium transition ${activeTab === 'overview'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`px-6 py-3 rounded-lg font-medium transition ${activeTab === 'api'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
          >
            API Demo
          </button>
          <button
            onClick={() => setActiveTab('mcp')}
            className={`px-6 py-3 rounded-lg font-medium transition ${activeTab === 'mcp'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
          >
            MCP Demo
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`px-6 py-3 rounded-lg font-medium transition ${activeTab === 'code'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
          >
            Code Examples
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">What's the Difference?</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* API Card */}
              <div className="border-2 border-blue-200 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Network className="w-8 h-8 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">API (Application Programming Interface)</h3>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span className="text-gray-700">Single-purpose endpoints that return specific data</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span className="text-gray-700">You request exactly what you need, you get exactly that back</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span className="text-gray-700">Stateless - each request stands alone</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span className="text-gray-700">Great for retrieving or sending specific pieces of data</span>
                  </li>
                </ul>
              </div>

              {/* MCP Card */}
              <div className="border-2 border-purple-200 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-8 h-8 text-purple-600" />
                  <h3 className="text-xl font-bold text-gray-900">MCP (Model Context Protocol)</h3>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span className="text-gray-700">Gives AI models access to multiple tools and data sources</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span className="text-gray-700">AI decides which tools to use based on your request</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span className="text-gray-700">Can chain multiple operations together intelligently</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span className="text-gray-700">Context-aware and conversational</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Visual Diagram */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Visual Comparison</h3>

              {/* API Flow */}
              <div className="mb-6">
                <p className="font-semibold text-blue-600 mb-3">API: Direct Request/Response</p>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-300 px-4 py-2 rounded text-gray-900 font-medium">Your App</div>
                  <div className="text-2xl text-gray-700 font-bold">→</div>
                  <div className="bg-blue-300 px-4 py-2 rounded text-gray-900 font-medium">Weather API</div>
                  <div className="text-2xl text-gray-700 font-bold">→</div>
                  <div className="bg-blue-300 px-4 py-2 rounded text-gray-900 font-medium">Weather Data</div>
                </div>
              </div>

              {/* MCP Flow */}
              <div>
                <p className="font-semibold text-purple-600 mb-3">MCP: Intelligent Tool Selection</p>
                <div className="space-y-3">
                  {/* Step 1: Question to AI + MCP */}
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium">Your Question</div>
                    <div className="text-2xl text-gray-700 font-bold">→</div>
                    <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium">AI + MCP</div>
                  </div>

                  {/* Step 2: Downward arrow from AI + MCP */}
                  <div className="flex items-center">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium opacity-0 pointer-events-none select-none">Your Question</div>
                      <div className="text-2xl text-gray-700 font-bold opacity-0 pointer-events-none select-none">→</div>
                    </div>
                    <div className="flex justify-center" style={{ width: '140px' }}>
                      <div className="text-2xl text-gray-700 font-bold">↓</div>
                    </div>
                  </div>

                  {/* Step 3: Tools in column layout */}
                  <div className="flex items-center">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium opacity-0 pointer-events-none select-none">Your Question</div>
                      <div className="text-2xl text-gray-700 font-bold opacity-0 pointer-events-none select-none">→</div>
                    </div>
                    <div className="flex justify-center" style={{ width: '140px' }}>
                      <div className="flex flex-col gap-2">
                        <div className="bg-green-300 px-3 py-1 rounded text-sm text-gray-900 font-medium">Weather API</div>
                        <div className="bg-green-300 px-3 py-1 rounded text-sm text-gray-900 font-medium">Calendar</div>
                        <div className="bg-green-300 px-3 py-1 rounded text-sm text-gray-900 font-medium">User Preferences</div>
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Downward arrow to Answer */}
                  <div className="flex items-center">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium opacity-0 pointer-events-none select-none">Your Question</div>
                      <div className="text-2xl text-gray-700 font-bold opacity-0 pointer-events-none select-none">→</div>
                    </div>
                    <div className="flex justify-center" style={{ width: '140px' }}>
                      <div className="text-2xl text-gray-700 font-bold">↓</div>
                    </div>
                  </div>

                  {/* Step 5: Intelligent Answer */}
                  <div className="flex items-center">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium opacity-0 pointer-events-none select-none">Your Question</div>
                      <div className="text-2xl text-gray-700 font-bold opacity-0 pointer-events-none select-none">→</div>
                    </div>
                    <div className="flex justify-center" style={{ width: '140px' }}>
                      <div className="bg-purple-300 px-4 py-2 rounded text-gray-900 font-medium">Intelligent Answer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* API Demo Tab */}
        {activeTab === 'api' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">API Demo: Simple Weather Request</h2>
            <p className="text-gray-600 mb-6">
              Click the button to make a direct API call. You get exactly what you ask for.
            </p>

            <div className="space-y-4">
              <button
                onClick={callAPI}
                disabled={apiLoading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition font-medium"
              >
                {apiLoading ? 'Fetching...' : 'Call Weather API'}
              </button>

              {apiResponse && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-bold mb-3 text-gray-900">API Response:</h3>
                  <div className="bg-white p-4 rounded border-2 border-gray-200 font-mono text-sm">
                    <pre className="text-gray-900">{JSON.stringify(apiResponse, null, 2)}</pre>
                  </div>
                  <p className="mt-4 text-gray-600">
                    The API returned raw data. Your application needs to decide what to do with it.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MCP Demo Tab */}
        {activeTab === 'mcp' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">MCP Demo: Contextual Interaction</h2>
            <p className="text-gray-600 mb-6">
              Watch how MCP allows the AI to access multiple tools and provide intelligent responses.
            </p>

            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  onClick={() => mcpStep === 0 && mcpInteraction(0)}
                  disabled={mcpStep > 0}
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition font-medium"
                >
                  Step 1: Ask about weather
                </button>
                <button
                  onClick={() => mcpStep === 1 && mcpInteraction(1)}
                  disabled={mcpStep !== 1}
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition font-medium"
                >
                  Step 2: Follow-up question
                </button>
                <button
                  onClick={resetMCP}
                  className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition font-medium"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-3">
                {mcpMessages.map((msg, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="font-semibold text-blue-900">You:</p>
                      <p className="text-gray-700">{msg.user}</p>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold text-purple-900">AI (via MCP):</p>
                        <div className="flex gap-1 ml-auto">
                          {msg.tools.map((tool, i) => (
                            <span key={i} className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700">{msg.mcp}</p>
                      {msg.data && (
                        <div className="mt-3 bg-white p-3 rounded border border-purple-200">
                          <p className="text-xs font-semibold text-gray-600 mb-1">Tools accessed:</p>
                          {Object.entries(msg.data).map(([key, value]) => (
                            <p key={key} className="text-sm text-gray-800">
                              <span className="font-semibold text-gray-900">{key}:</span> <span className="text-gray-700">{value}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Code Examples Tab */}
        {activeTab === 'code' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Code Examples</h2>

            <div className="space-y-6">
              {/* API Code */}
              <div>
                <h3 className="text-xl font-bold mb-3 text-blue-600">API Call Example</h3>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-sm">{`// Traditional API call
const response = await fetch('https://api.weather.com/current', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

const data = await response.json();
// Returns: { temperature: 72, condition: "Sunny", ... }

// You handle all the logic
if (data.temperature > 70) {
  console.log("It's nice outside!");
}`}</pre>
                </div>
              </div>

              {/* MCP Code */}
              <div>
                <h3 className="text-xl font-bold mb-3 text-purple-600">MCP Implementation Example</h3>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-sm">{`// MCP Server provides tools to the AI
const mcpServer = {
  tools: [
    {
      name: "get_weather",
      description: "Get current weather data",
      execute: async (location) => {
        // Calls weather API internally
        return { temp: 72, condition: "Sunny" };
      }
    },
    {
      name: "check_calendar",
      description: "Check user's calendar",
      execute: async (date) => {
        return { events: ["Free afternoon"] };
      }
    },
    {
      name: "get_preferences",
      description: "Get user preferences",
      execute: async () => {
        return { likes_outdoors: true };
      }
    }
  ]
};

// The AI decides which tools to use
const aiResponse = await claude.message({
  messages: [{ 
    role: "user", 
    content: "Should I plan outdoor activities today?" 
  }],
  tools: mcpServer.tools
});

// AI automatically:
// 1. Calls get_weather()
// 2. Calls check_calendar()
// 3. Calls get_preferences()
// 4. Synthesizes an intelligent answer
// "You have a free afternoon and it'll be sunny at 72°F. 
//  Perfect for outdoor activities!"`}</pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MCPvsAPIDemo;