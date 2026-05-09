'use client';

import { useState } from 'react';
import SpendForm from '@/components/SpendForm';
import { auditEngine } from '@/utils/auditEngine';
import { ToolInput, CompanyProfile, AuditResult } from '@/types';

export default function Home() {
  const [auditResults, setAuditResults] = useState<AuditResult[]>([]);

  const handleFormSubmit = (tools: ToolInput[], profile: CompanyProfile) => {
    const results = auditEngine(tools, profile);
    console.log('Audit Results:', results);
    setAuditResults(results);
  };

  const totalSavings = auditResults.reduce((sum, result) => sum + result.estimatedSavings, 0);

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <header className="px-6 py-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Optimo</h1>
            <p className="text-gray-600 mt-1">Optimize your AI usage</p>
          </div>
        </div>
      </header>

      <main className="px-6 pb-12 max-w-6xl mx-auto">
        <SpendForm onSubmit={handleFormSubmit} />

        {auditResults.length > 0 && (
          <div className="mt-8 space-y-6">
            {/* Total Savings Card */}
            <div className="bg-[#d4ff00] rounded-3xl p-8 shadow-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Total Potential Savings</h2>
              <div className="text-5xl font-bold text-gray-900 mb-2">
                $ {totalSavings.toLocaleString()}
              </div>
              <p className="text-gray-700">per month</p>
            </div>

            {/* Individual Recommendations */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">Recommendations</h2>
              {auditResults.map((result, index) => (
                <div key={index} className="bg-white rounded-3xl p-6 shadow-md">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900">{result.toolName}</h3>
                      <p className="text-gray-600 font-medium mt-1">{result.recommendedAction}</p>
                    </div>
                    <div className="ml-6 bg-gray-900 text-white rounded-full px-4 py-2 text-center min-w-[120px]">
                      <p className="text-xs opacity-80">Save</p>
                      <p className="text-xl font-bold">${result.estimatedSavings}</p>
                      <p className="text-xs opacity-80">/month</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{result.reasoning}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
