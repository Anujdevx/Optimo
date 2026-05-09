'use client';

import { useState, useEffect } from 'react';
import { ToolInput, CompanyProfile } from '@/types';

interface SpendFormProps {
  onSubmit: (tools: ToolInput[], profile: CompanyProfile) => void;
}

const TOOL_OPTIONS = [
  'Cursor',
  'GitHub Copilot',
  'ChatGPT',
  'Claude',
  'Anthropic API',
  'OpenAI API',
  'Gemini',
];

const PLAN_OPTIONS: Record<string, string[]> = {
  'Cursor': ['Free', 'Pro', 'Business'],
  'GitHub Copilot': ['Individual', 'Business', 'Enterprise'],
  'ChatGPT': ['Free', 'Plus', 'Team', 'Enterprise'],
  'Claude': ['Free', 'Pro', 'Team', 'Enterprise'],
  'Anthropic API': ['Claude 3.5 Sonnet', 'Claude 3 Opus', 'Claude 3 Haiku'],
  'OpenAI API': ['GPT-4o', 'GPT-4o mini', 'GPT-4 Turbo', 'GPT-3.5 Turbo'],
  'Gemini': ['Gemini 1.5 Pro', 'Gemini 1.5 Flash', 'Gemini 1.0 Pro'],
};

const USE_CASE_OPTIONS = [
  { value: 'coding', label: 'Coding' },
  { value: 'writing', label: 'Writing' },
  { value: 'data', label: 'Data Analysis' },
  { value: 'research', label: 'Research' },
  { value: 'mixed', label: 'Mixed Usage' },
];

export default function SpendForm({ onSubmit }: SpendFormProps) {
  const [teamSize, setTeamSize] = useState<number>(1);
  const [primaryUseCase, setPrimaryUseCase] = useState<CompanyProfile['primaryUseCase']>('coding');
  const [tools, setTools] = useState<ToolInput[]>([
    { toolName: 'ChatGPT', currentPlan: 'Plus', monthlySpend: 0, numberOfSeats: 1 },
  ]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('optimo-form-data');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setTeamSize(data.teamSize || 1);
        setPrimaryUseCase(data.primaryUseCase || 'coding');
        setTools(data.tools || [{ toolName: 'ChatGPT', currentPlan: 'Plus', monthlySpend: 0, numberOfSeats: 1 }]);
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    const data = { teamSize, primaryUseCase, tools };
    localStorage.setItem('optimo-form-data', JSON.stringify(data));
  }, [teamSize, primaryUseCase, tools]);

  const addTool = () => {
    setTools([
      ...tools,
      { toolName: 'ChatGPT', currentPlan: 'Plus', monthlySpend: 0, numberOfSeats: 1 },
    ]);
  };

  const removeTool = (index: number) => {
    setTools(tools.filter((_, i) => i !== index));
  };

  const updateTool = (index: number, field: keyof ToolInput, value: string | number) => {
    const updated = [...tools];
    updated[index] = { ...updated[index], [field]: value };
    setTools(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: CompanyProfile = { teamSize, primaryUseCase };
    onSubmit(tools, profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Company Profile Card */}
      <div className="bg-white rounded-3xl p-6 shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Company Profile</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="teamSize" className="block text-sm font-semibold text-gray-900 mb-2">
              Team Size
            </label>
            <input
              id="teamSize"
              type="number"
              min="1"
              value={teamSize}
              onChange={(e) => setTeamSize(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 font-medium"
              required
            />
          </div>

          <div>
            <label htmlFor="primaryUseCase" className="block text-sm font-semibold text-gray-900 mb-2">
              Primary Use Case
            </label>
            <select
              id="primaryUseCase"
              value={primaryUseCase}
              onChange={(e) => setPrimaryUseCase(e.target.value as CompanyProfile['primaryUseCase'])}
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 font-medium"
              required
            >
              {USE_CASE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* AI Tools Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">AI Tools</h2>
          <button
            type="button"
            onClick={addTool}
            className="px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-semibold text-sm"
          >
            + Add Tool
          </button>
        </div>

        <div className="space-y-4">
          {tools.map((tool, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Tool #{index + 1}</h3>
                {tools.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTool(index)}
                    className="text-red-600 hover:text-red-800 font-semibold text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Tool Name
                  </label>
                  <select
                    value={tool.toolName}
                    onChange={(e) => {
                      updateTool(index, 'toolName', e.target.value);
                      // Reset plan when tool changes
                      const firstPlan = PLAN_OPTIONS[e.target.value]?.[0] || '';
                      updateTool(index, 'currentPlan', firstPlan);
                    }}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 font-medium"
                    required
                  >
                    {TOOL_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Current Plan
                  </label>
                  <select
                    value={tool.currentPlan}
                    onChange={(e) => updateTool(index, 'currentPlan', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 font-medium"
                    required
                  >
                    {(PLAN_OPTIONS[tool.toolName] || []).map((plan) => (
                      <option key={plan} value={plan}>
                        {plan}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Monthly Spend ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={tool.monthlySpend}
                    onChange={(e) => updateTool(index, 'monthlySpend', parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Number of Seats
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={tool.numberOfSeats}
                    onChange={(e) => updateTool(index, 'numberOfSeats', parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 font-medium"
                    required
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full px-6 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-bold text-lg shadow-lg"
      >
        Analyze Spend
      </button>
    </form>
  );
}
