import React from 'react';
import { FileText, Download, Filter, MoreVertical, Calendar, Mail } from 'lucide-react';
import { MOCK_RECENT_SCANS } from '../services/mockApi';

export const Reports: React.FC = () => {
  return (
    <div className="space-y-6 pb-10">
       <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Scan Reports</h1>
            <p className="text-gray-500 dark:text-gray-400">Generate, view, and export detailed security reports.</p>
         </div>
         <button className="bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-slate-700 shadow-sm flex items-center gap-2 transition-colors">
            <Filter size={16} /> Filter Reports
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* Report Generation Card */}
         <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 dark:from-indigo-900 dark:to-indigo-950 rounded-xl shadow-lg p-6 text-white flex flex-col justify-between">
            <div>
               <div className="bg-white/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <FileText size={24} />
               </div>
               <h3 className="text-lg font-bold mb-2">Generate New Report</h3>
               <p className="text-indigo-100 text-sm mb-6">Create a custom report from recent scan data. Choose formats including PDF, CSV, and JSON.</p>
            </div>
            <button className="bg-white text-indigo-700 dark:text-indigo-900 font-semibold py-2.5 px-4 rounded-lg hover:bg-indigo-50 transition-colors w-full text-center shadow-sm">
               Create Report
            </button>
         </div>

         {/* Templates */}
         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 flex flex-col">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Templates</h3>
            <div className="space-y-3 flex-1">
               <div className="p-3 border border-gray-100 dark:border-slate-700 rounded-lg hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20 cursor-pointer transition-colors group">
                  <div className="flex items-center justify-between mb-1">
                     <span className="font-medium text-sm text-gray-900 dark:text-gray-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">Executive Summary</span>
                     <Download size={14} className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">High-level risk overview for management</p>
               </div>
               <div className="p-3 border border-gray-100 dark:border-slate-700 rounded-lg hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20 cursor-pointer transition-colors group">
                   <div className="flex items-center justify-between mb-1">
                     <span className="font-medium text-sm text-gray-900 dark:text-gray-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">Technical Detail</span>
                     <Download size={14} className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Full technical analysis for engineering</p>
               </div>
               <div className="p-3 border border-gray-100 dark:border-slate-700 rounded-lg hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20 cursor-pointer transition-colors group">
                   <div className="flex items-center justify-between mb-1">
                     <span className="font-medium text-sm text-gray-900 dark:text-gray-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">Compliance Audit</span>
                     <Download size={14} className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">ISO 27001 / SOC2 compliance check</p>
               </div>
            </div>
         </div>

         {/* Scheduled */}
         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-4">
               <h3 className="font-semibold text-gray-900 dark:text-white">Scheduled Reports</h3>
               <button className="text-indigo-600 dark:text-indigo-400 text-xs font-medium hover:underline">Manage</button>
            </div>
            <div className="space-y-4">
               <div className="flex items-start gap-3">
                  <div className="bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 p-2 rounded-md">
                     <Calendar size={18} />
                  </div>
                  <div>
                     <div className="font-medium text-sm text-gray-900 dark:text-white">Weekly Security Digest</div>
                     <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Every Monday at 9:00 AM</div>
                     <div className="flex items-center gap-1 mt-2">
                        <span className="text-[10px] bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 px-1.5 py-0.5 rounded">PDF</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1"><Mail size={10} /> 3 recipients</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Reports List */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-gray-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Generated Reports Archive</h3>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-gray-50 dark:bg-slate-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-medium">
                  <tr>
                     <th className="px-6 py-3">Report Name</th>
                     <th className="px-6 py-3">Type</th>
                     <th className="px-6 py-3">Generated Date</th>
                     <th className="px-6 py-3">Source Scan</th>
                     <th className="px-6 py-3">Size</th>
                     <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                  {MOCK_RECENT_SCANS.filter(s => s.status === 'completed').map((scan, i) => (
                     <tr key={scan.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded">
                                 <FileText size={18} />
                              </div>
                              <div>
                                 <div className="font-medium text-gray-900 dark:text-white">Security Audit - {scan.domain}</div>
                                 <div className="text-xs text-gray-400">PDF Document</div>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4">
                           <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300">
                              Technical
                           </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                           {new Date(scan.timestamp).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                           {scan.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 font-mono">
                           {2.4 + i * 0.5} MB
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex items-center justify-end gap-2">
                              <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                 <Download size={18} />
                              </button>
                              <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">
                                 <MoreVertical size={18} />
                              </button>
                           </div>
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