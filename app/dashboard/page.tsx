'use client';

import { useState, useEffect } from 'react';
import { Target, TrendingUp, Users, Bell, AlertCircle } from 'lucide-react';

type Tab = 'commitments' | 'stats' | 'accountability' | 'notifications';

interface Commitment {
  name: string;
  startDate: string;
  streak: number;
  relapseCount: number;
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('commitments');
  const [commitment, setCommitment] = useState<Commitment>({
    name: 'Social Media',
    startDate: new Date().toISOString(),
    streak: 0,
    relapseCount: 0
  });

  useEffect(() => {
    const saved = localStorage.getItem('commitment');
    if (saved) {
      setCommitment(JSON.parse(saved));
    }
  }, []);

  const handleReportSlip = () => {
    const updated = {
      ...commitment,
      streak: 0,
      relapseCount: commitment.relapseCount + 1,
      startDate: new Date().toISOString()
    };
    setCommitment(updated);
    localStorage.setItem('commitment', JSON.stringify(updated));
  };

  const tabs = [
    { id: 'commitments' as Tab, label: 'Commitments', icon: Target },
    { id: 'stats' as Tab, label: 'Stats', icon: TrendingUp },
    { id: 'accountability' as Tab, label: 'Accountability', icon: Users },
    { id: 'notifications' as Tab, label: 'Notifications', icon: Bell },
  ];

  const daysSinceStart = Math.floor(
    (new Date().getTime() - new Date(commitment.startDate).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black opacity-90"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 top-0 right-0 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 bottom-0 left-0 animate-pulse"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="p-6 border-b border-gray-800">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-white">Commit</h1>
            <p className="text-gray-400 mt-1">Your freedom dashboard</p>
          </div>
        </header>

        <div className="flex-1 max-w-6xl w-full mx-auto p-6 space-y-6">
          {activeTab === 'commitments' && (
            <div className="space-y-6">
              <div className="card-dark p-8 text-center space-y-6">
                <div className="space-y-2">
                  <h2 className="text-6xl font-bold text-white">{daysSinceStart}</h2>
                  <p className="text-xl text-gray-300">
                    {daysSinceStart === 0 ? 'Start your journey today' : daysSinceStart === 1 ? 'Day of freedom' : 'Days of freedom'}
                  </p>
                  <p className="text-orange-500 font-semibold text-lg">
                    {daysSinceStart > 0 ? "You're winning!" : "Take the first step"}
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-500"
                      style={{ width: `${Math.min((daysSinceStart / 30) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    {daysSinceStart}/30 days to first milestone
                  </p>
                </div>

                <div className="pt-4">
                  <p className="text-gray-300 text-lg italic">
                    "Control is needed, not weakness."
                  </p>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-xl font-bold text-white mb-4">Active Commitment</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                    <div>
                      <p className="text-white font-semibold">{commitment.name}</p>
                      <p className="text-sm text-gray-400">
                        Started {new Date(commitment.startDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-orange-500">{daysSinceStart}</p>
                      <p className="text-xs text-gray-400">days clean</p>
                    </div>
                  </div>

                  <button
                    onClick={handleReportSlip}
                    className="w-full px-6 py-3 bg-red-500/20 border border-red-500 text-red-500 rounded-lg font-semibold hover:bg-red-500/30 transition-colors"
                  >
                    Report Slip
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-xl font-bold text-white mb-6">Your Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-black/40 rounded-lg text-center">
                    <p className="text-3xl font-bold text-orange-500">{daysSinceStart}</p>
                    <p className="text-sm text-gray-400 mt-1">Current Streak</p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg text-center">
                    <p className="text-3xl font-bold text-orange-500">{commitment.relapseCount}</p>
                    <p className="text-sm text-gray-400 mt-1">Total Relapses</p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg text-center">
                    <p className="text-3xl font-bold text-orange-500">
                      {commitment.relapseCount === 0 ? '100' : Math.round((daysSinceStart / (daysSinceStart + commitment.relapseCount)) * 100)}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Success Rate %</p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg text-center">
                    <p className="text-3xl font-bold text-orange-500">
                      {Math.floor((new Date().getTime() - new Date(commitment.startDate).getTime()) / (1000 * 60 * 60 * 24))}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Days Since Start</p>
                  </div>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-xl font-bold text-white mb-4">Progress Graph</h3>
                <div className="h-64 flex items-end justify-around gap-2 p-4 bg-black/40 rounded-lg">
                  {[...Array(7)].map((_, i) => {
                    const height = Math.random() * 100;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-gradient-to-t from-orange-500 to-orange-600 rounded-t" style={{ height: `${height}%` }}></div>
                        <p className="text-xs text-gray-400">Day {i + 1}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'accountability' && (
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-xl font-bold text-white mb-4">Accountability Partner</h3>
                <div className="space-y-4">
                  <p className="text-gray-300">
                    Connect with someone who will hold you accountable and support your journey.
                  </p>
                  <button className="btn-primary">
                    Find Accountability Partner
                  </button>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-xl font-bold text-white mb-4">Share Your Progress</h3>
                <p className="text-gray-300 mb-4">
                  Sharing your journey increases your chances of success by 65%.
                </p>
                <div className="flex gap-3">
                  <button className="flex-1 px-6 py-3 bg-white/10 border border-gray-700 text-white rounded-lg font-semibold hover:bg-white/20 transition-colors">
                    Share on WhatsApp
                  </button>
                  <button className="flex-1 px-6 py-3 bg-white/10 border border-gray-700 text-white rounded-lg font-semibold hover:bg-white/20 transition-colors">
                    Copy Link
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-xl font-bold text-white mb-4">Recent Notifications</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-black/40 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-semibold">Morning Reminder</p>
                      <p className="text-sm text-gray-400">Take control again today.</p>
                      <p className="text-xs text-gray-500 mt-1">8:00 AM</p>
                    </div>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-semibold">Evening Check-in</p>
                      <p className="text-sm text-gray-400">Did you win or slip today?</p>
                      <p className="text-xs text-gray-500 mt-1">9:00 PM</p>
                    </div>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-semibold">Milestone Achieved</p>
                      <p className="text-sm text-gray-400">You've completed 7 days! Keep going.</p>
                      <p className="text-xs text-gray-500 mt-1">Yesterday</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <nav className="border-t border-gray-800 bg-black/50 backdrop-blur-lg">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex justify-around">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'text-orange-500'
                        : 'text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
