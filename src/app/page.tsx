'use client';

import { useState, useMemo } from 'react';

export default function TextComparator() {
  const [leftText, setLeftText] = useState('');
  const [rightText, setRightText] = useState('');

  const compareTexts = useMemo(() => {
    const leftWords = leftText.split(/(\s+)/).filter(w => w.trim());
    const rightWords = rightText.split(/(\s+)/).filter(w => w.trim());
    
    // Longest Common Subsequence pentru a găsi cea mai bună potrivire
    const lcs = (arr1: string[], arr2: string[]): { left: number; right: number }[] => {
      const m = arr1.length;
      const n = arr2.length;
      const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
      
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          if (arr1[i - 1] === arr2[j - 1]) {
            dp[i][j] = dp[i - 1][j - 1] + 1;
          } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
          }
        }
      }
      
      // Reconstituie matches
      const matches: { left: number; right: number }[] = [];
      let i = m, j = n;
      while (i > 0 && j > 0) {
        if (arr1[i - 1] === arr2[j - 1]) {
          matches.unshift({ left: i - 1, right: j - 1 });
          i--;
          j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
          i--;
        } else {
          j--;
        }
      }
      return matches;
    };
    
    const matches = lcs(leftWords, rightWords);
    const matchedLeft = new Set(matches.map(m => m.left));
    const matchedRight = new Set(matches.map(m => m.right));
    
    let differences = 0;
    const leftHighlighted = [];
    const rightHighlighted = [];
    
    for (let i = 0; i < leftWords.length; i++) {
      if (!matchedLeft.has(i)) {
        differences++;
        leftHighlighted.push(
          <span key={i} className="bg-red-400 text-white px-1 rounded mx-0.5 font-semibold">
            {leftWords[i]}
          </span>
        );
      } else {
        leftHighlighted.push(
          <span key={i} className="text-black mx-0.5">
            {leftWords[i]}
          </span>
        );
      }
    }
    
    for (let i = 0; i < rightWords.length; i++) {
      if (!matchedRight.has(i)) {
        rightHighlighted.push(
          <span key={i} className="bg-green-400 text-white px-1 rounded mx-0.5 font-semibold">
            {rightWords[i]}
          </span>
        );
      } else {
        rightHighlighted.push(
          <span key={i} className="text-black mx-0.5">
            {rightWords[i]}
          </span>
        );
      }
    }
    
    return { leftHighlighted, rightHighlighted, differences };
  }, [leftText, rightText]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          Comparator de Text
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Compară două texte și vezi diferențele evidențiate
        </p>
        
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-400 rounded"></div>
              <span className="text-sm text-gray-700">Text stânga (diferit)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-400 rounded"></div>
              <span className="text-sm text-gray-700">Text dreapta (diferit)</span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-full text-xl font-bold shadow-lg">
              {compareTexts.differences} {compareTexts.differences === 1 ? 'diferență' : 'diferențe'} găsite
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-indigo-600 text-white px-6 py-4">
              <h2 className="text-xl font-semibold">Text Stânga</h2>
            </div>
            <div className="p-6">
              <textarea
                value={leftText}
                onChange={(e) => setLeftText(e.target.value)}
                className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none resize-none font-mono text-sm text-black"
                placeholder="Introdu primul text aici..."
              />
              <div className="mt-4 p-4 bg-gray-50 rounded-lg min-h-64 border-2 border-gray-200 font-mono text-sm whitespace-pre-wrap break-words">
                {compareTexts.leftHighlighted.length > 0 ? compareTexts.leftHighlighted : (
                  <span className="text-gray-400">Rezultatul va apărea aici...</span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-emerald-600 text-white px-6 py-4">
              <h2 className="text-xl font-semibold">Text Dreapta</h2>
            </div>
            <div className="p-6">
              <textarea
                value={rightText}
                onChange={(e) => setRightText(e.target.value)}
                className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none resize-none font-mono text-sm text-black"
                placeholder="Introdu al doilea text aici..."
              />
              <div className="mt-4 p-4 bg-gray-50 rounded-lg min-h-64 border-2 border-gray-200 font-mono text-sm whitespace-pre-wrap break-words">
                {compareTexts.rightHighlighted.length > 0 ? compareTexts.rightHighlighted : (
                  <span className="text-gray-400">Rezultatul va apărea aici...</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}