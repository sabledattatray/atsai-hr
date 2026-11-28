'use client';

import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../../lib/api-client';
import {
  Building2,
  GitBranch,
  Layers,
  Award,
  Plus,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function OrganizationPage() {
  const [activeTab, setActiveTab] = useState<'departments' | 'designations' | 'branches' | 'grades'>('departments');
  const [data, setData] = useState<{
    branches: any[];
    departments: any[];
    designations: any[];
    jobGrades: any[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [deptForm, setDeptForm] = useState({ name: '', code: '' });
  const [desigForm, setDesigForm] = useState({ name: '', code: '', level: 1 });
  const [branchForm, setBranchForm] = useState({ name: '', code: '', city: '', state: '', isHeadquarters: false });

  const loadData = async () => {
    try {
      setIsLoading(true);
      const res = await apiRequest('/organisations/meta');
      setData(res);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      if (activeTab === 'departments') {
        await apiRequest('/organisations/departments', {
          method: 'POST',
          body: JSON.stringify(deptForm),
        });
        setDeptForm({ name: '', code: '' });
      } else if (activeTab === 'designations') {
        await apiRequest('/organisations/designations', {
          method: 'POST',
          body: JSON.stringify(desigForm),
        });
        setDesigForm({ name: '', code: '', level: 1 });
      } else if (activeTab === 'branches') {
        await apiRequest('/organisations/branches', {
          method: 'POST',
          body: JSON.stringify(branchForm),
        });
        setBranchForm({ name: '', code: '', city: '', state: '', isHeadquarters: false });
      }
      setIsModalOpen(false);
      await loadData();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Organization Master</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage company departments, hierarchical designations, branch offices, and job grades.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold shadow-md shadow-indigo-600/30 transition flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>
            {activeTab === 'departments' && 'New Department'}
            {activeTab === 'designations' && 'New Designation'}
            {activeTab === 'branches' && 'New Office Branch'}
            {activeTab === 'grades' && 'New Job Grade'}
          </span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('departments')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'departments'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Departments ({data?.departments?.length ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('designations')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'designations'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Designations ({data?.designations?.length ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('branches')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'branches'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Branches ({data?.branches?.length ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('grades')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'grades'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <GitBranch className="w-4 h-4" />
          <span>Job Grades ({data?.jobGrades?.length ?? 0})</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-2" />
          <p className="text-sm">Loading organization structure...</p>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          {activeTab === 'departments' && (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Department Name</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Hierarchy Level</th>
                  <th className="px-6 py-4">Created Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {data?.departments?.map((dept) => (
                  <tr key={dept.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-6 py-4 font-semibold text-white">{dept.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-indigo-300">{dept.code}</td>
                    <td className="px-6 py-4 text-xs text-slate-400">{dept.parent?.name || 'Top-Level'}</td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {new Date(dept.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'designations' && (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Designation Title</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Seniority Band</th>
                  <th className="px-6 py-4">Created Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {data?.designations?.map((desig) => (
                  <tr key={desig.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-6 py-4 font-semibold text-white">{desig.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-indigo-300">{desig.code}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-300 border border-slate-700">
                        Level {desig.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {new Date(desig.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'branches' && (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Branch Office</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Headquarters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {data?.branches?.map((branch) => (
                  <tr key={branch.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-6 py-4 font-semibold text-white">{branch.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-indigo-300">{branch.code}</td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      {branch.city}, {branch.state} ({branch.country})
                    </td>
                    <td className="px-6 py-4">
                      {branch.isHeadquarters ? (
                        <span className="px-2 py-0.5 rounded text-[11px] bg-emerald-950 text-emerald-300 border border-emerald-800 font-medium">
                          HQ Primary
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">Regional Branch</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'grades' && (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Grade Name</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Level</th>
                  <th className="px-6 py-4">Salary Band (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {data?.jobGrades?.map((grade) => (
                  <tr key={grade.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-6 py-4 font-semibold text-white">{grade.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-indigo-300">{grade.code}</td>
                    <td className="px-6 py-4 text-xs">Level {grade.level}</td>
                    <td className="px-6 py-4 text-xs text-emerald-400 font-medium">
                      {grade.minSalary ? `₹${grade.minSalary.toLocaleString()} - ₹${grade.maxSalary?.toLocaleString()}` : 'Configurable'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">
              Add New {activeTab === 'departments' ? 'Department' : activeTab === 'designations' ? 'Designation' : 'Branch'}
            </h3>

            <form onSubmit={handleCreate} className="space-y-4">
              {activeTab === 'departments' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Name</label>
                    <input
                      type="text"
                      required
                      value={deptForm.name}
                      onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                      placeholder="e.g. Product Marketing"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Code</label>
                    <input
                      type="text"
                      required
                      value={deptForm.code}
                      onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. MKT"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                </>
              )}

              {activeTab === 'designations' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={desigForm.name}
                      onChange={(e) => setDesigForm({ ...desigForm, name: e.target.value })}
                      placeholder="e.g. Staff Software Engineer"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Code</label>
                    <input
                      type="text"
                      required
                      value={desigForm.code}
                      onChange={(e) => setDesigForm({ ...desigForm, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. STAFF-SWE"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Seniority Level (1-10)</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={desigForm.level}
                      onChange={(e) => setDesigForm({ ...desigForm, level: parseInt(e.target.value) || 1 })}
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </>
              )}

              {activeTab === 'branches' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Branch Name</label>
                    <input
                      type="text"
                      required
                      value={branchForm.name}
                      onChange={(e) => setBranchForm({ ...branchForm, name: e.target.value })}
                      placeholder="e.g. Mumbai Regional Office"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={branchForm.city}
                        onChange={(e) => setBranchForm({ ...branchForm, city: e.target.value })}
                        placeholder="Mumbai"
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">State</label>
                      <input
                        type="text"
                        required
                        value={branchForm.state}
                        onChange={(e) => setBranchForm({ ...branchForm, state: e.target.value })}
                        placeholder="Maharashtra"
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Code</label>
                    <input
                      type="text"
                      required
                      value={branchForm.code}
                      onChange={(e) => setBranchForm({ ...branchForm, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. BOM-01"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Record</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
