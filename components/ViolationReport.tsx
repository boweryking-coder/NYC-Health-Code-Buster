import React from 'react';
import { Violation, Severity } from '../types';

interface ViolationReportProps {
  violations: Violation[];
}

const getSeverityStyles = (severity: Severity) => {
  switch (severity) {
    case Severity.High:
      return 'border-red-500 bg-gradient-to-r from-red-50 to-white';
    case Severity.Medium:
      return 'border-yellow-500 bg-gradient-to-r from-yellow-50 to-white';
    case Severity.Low:
      return 'border-green-500 bg-gradient-to-r from-green-50 to-white';
    default:
      return 'border-gray-300 bg-gray-50';
  }
};

const SeverityBadge: React.FC<{ severity: Severity }> = ({ severity }) => {
  const badgeColors: Record<Severity, string> = {
    [Severity.High]: 'bg-red-500 text-white',
    [Severity.Medium]: 'bg-yellow-500 text-white',
    [Severity.Low]: 'bg-green-500 text-white',
  };
  return <span className={`px-3 py-1 text-xs font-bold rounded-full ${badgeColors[severity]}`}>{severity}</span>;
};


export const ViolationReport: React.FC<ViolationReportProps> = ({ violations }) => {
  if (violations.length === 0) {
    return (
      <div className="text-center p-8 bg-gradient-to-br from-green-50 via-white to-green-100 border-2 border-dashed border-green-400 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-2xl font-bold text-green-800 mt-4">No Violations Found!</h3>
        <p className="mt-2 text-green-700">Based on the analysis, no health code violations were detected in the provided image.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-3xl font-bold text-gray-800 mb-6">Analysis Report</h3>
      <div className="space-y-4">
        {violations.map((v, index) => (
          <div key={index} className={`border-l-4 p-4 rounded-r-lg shadow-md ${getSeverityStyles(v.severity)}`}>
            <div className="flex justify-between items-start">
              <h4 className="text-lg font-semibold text-gray-900 pr-4">{v.violation}</h4>
              <SeverityBadge severity={v.severity} />
            </div>
            <p className="mt-2 text-gray-700">{v.description}</p>
            <div className="mt-4 pt-3 border-t border-gray-200/80">
              <p className="text-sm font-semibold text-indigo-800">Suggested Remedy:</p>
              <p className="text-sm text-gray-600">{v.remedy}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};