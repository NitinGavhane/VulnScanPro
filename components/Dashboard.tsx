import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Activity, ShieldCheck, AlertOctagon, TrendingUp, Clock, ArrowUpRight } from 'lucide-react';
import { MOCK_RECENT_SCANS } from '../services/mockApi';

const SEVERITY_DATA = [
  { name: 'Critical', value: 4, color: '#ef4444' },
  { name: 'High', value: 8, color: '#f97316' },
  { name: 'Medium', value: 12, color: '#eab308' },
  { name: 'Low', value: 15, color: '#22c55e' },
];

const HISTORY_DATA = [
  { name: 'Mon', risks: 12 },
  { name: 'Tue', risks: 19 },
  { name: 'Wed', risks: 8 },
  { name: 'Thu', risks: 15 },
  { name: 'Fri', risks: 22 },
  { name: 'Sat', risks: 10 },
  { name: 'Sun', risks: 5 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center justify-between">
         <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Security Dashboard</h1>
         <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm">
           <Clock size={14} /> Last updated: Just now
         </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
               <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">Total Scans</span>
               <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                 <Activity size={20} />
               </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">1,284</div>
            <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 font-medium">
               <TrendingUp size={12} /> +12% from last month
            </div>
         </div>
         
         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
               <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">Avg Risk Score</span>
               <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
                 <ShieldCheck size={20} />
               </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">76<span className="text-sm text-gray-400 dark:text-gray-500 font-normal">/100</span></div>
            <div className="text-xs text-gray-400 dark:text-gray-500">Higher is safer</div>
         </div>

         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
               <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">Critical Issues</span>
               <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
                 <AlertOctagon size={20} />
               </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">4</div>
            <div className="text-xs text-red-600 dark:text-red-400 font-medium">Action required</div>
         </div>

         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
               <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">MTTR</span>
               <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg">
                 <Clock size={20} />
               </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">4.2<span className="text-sm text-gray-400 dark:text-gray-500 font-normal"> days</span></div>
            <div className="text-xs text-green-600 dark:text-green-400 font-medium">-0.5 days avg</div>
         </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Risk Trend */}
         <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Vulnerability Trends</h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={HISTORY_DATA}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" strokeOpacity={0.2} />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                     <RechartsTooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#1e293b', color: '#fff'}}
                     />
                     <Bar dataKey="risks" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Severity Distribution */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Current Risk Distribution</h3>
            <div className="h-64 relative">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie
                        data={SEVERITY_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                     >
                        {SEVERITY_DATA.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Pie>
                     <RechartsTooltip contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff'}} />
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                     <span className="block text-2xl font-bold text-gray-900 dark:text-white">39</span>
                     <span className="text-xs text-gray-500 dark:text-gray-400">Total</span>
                  </div>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
               {SEVERITY_DATA.map(item => (
                  <div key={item.name} className="flex items-center gap-2 text-sm">
                     <span className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.color}}></span>
                     <span className="text-gray-600 dark:text-gray-300">{item.name}</span>
                     <span className="ml-auto font-medium text-gray-900 dark:text-white">{item.value}</span>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* Recent Scans */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Scans</h3>
            <button className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-sm font-medium hover:underline">View All</button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-medium">
                  <tr>
                     <th className="px-6 py-3">Domain/Target</th>
                     <th className="px-6 py-3">Date</th>
                     <th className="px-6 py-3">Status</th>
                     <th className="px-6 py-3">Risk Score</th>
                     <th className="px-6 py-3">Duration</th>
                     <th className="px-6 py-3 text-right">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                  {MOCK_RECENT_SCANS.map(scan => (
                     <tr key={scan.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="px-6 py-4">
                           <div className="font-medium text-gray-900 dark:text-white">{scan.domain}</div>
                           <div className="text-xs text-gray-400">{scan.id}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                           {new Date(scan.timestamp).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                           <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                              ${scan.status === 'completed' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400' : 
                                scan.status === 'failed' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400' : 
                                'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400'}`}>
                              {scan.status}
                           </span>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-2">
                              <div className="flex-1 w-20 h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                 <div 
                                    className={`h-full rounded-full ${scan.riskScore > 90 ? 'bg-green-500' : scan.riskScore > 70 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                    style={{width: `${scan.riskScore}%`}} 
                                 />
                              </div>
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{scan.riskScore}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 font-mono">{scan.duration}</td>
                        <td className="px-6 py-4 text-right">
                           <button className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                              <ArrowUpRight size={18} />
                           </button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};