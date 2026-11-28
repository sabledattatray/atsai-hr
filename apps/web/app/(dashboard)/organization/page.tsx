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
  X,
  MapPin,
} from 'lucide-react';

const FALLBACK_DATA = {
  branches: [
    { id: 'br-1', name: 'Bangalore Global HQ', code: 'BLR-HQ', city: 'Bangalore', state: 'Karnataka', isHeadquarters: true },
    { id: 'br-2', name: 'Mumbai Financial Hub', code: 'BOM-01', city: 'Mumbai', state: 'Maharashtra', isHeadquarters: false },
    { id: 'br-3', name: 'Delhi NCR Office', code: 'DEL-01', city: 'Gurugram', state: 'Haryana', isHeadquarters: false },
  ],
  departments: [
    { id: 'dp-1', name: 'Executive Leadership', code: 'EXEC', headEmployee: { firstName: 'Sarah', lastName: 'Jenkins' } },
    { id: 'dp-2', name: 'Engineering & Platform', code: 'ENG', headEmployee: { firstName: 'Rajesh', lastName: 'Kumar' } },
    { id: 'dp-3', name: 'Product Management', code: 'PROD', headEmployee: { firstName: 'Priya', lastName: 'Sharma' } },
    { id: 'dp-4', name: 'Human Resources', code: 'HR', headEmployee: { firstName: 'Amit', lastName: 'Patel' } },
    { id: 'dp-5', name: 'Finance & Compliance', code: 'FIN', headEmployee: null },
  ],
  designations: [
    { id: 'ds-1', name: 'Chief Executive Officer', code: 'CEO', level: 1 },
    { id: 'ds-2', name: 'Staff Systems Architect', code: 'ARCH', level: 2 },
    { id: 'ds-3', name: 'Senior Backend Engineer', code: 'SR-BE', level: 3 },
    { id: 'ds-4', name: 'Product Lead', code: 'PL', level: 3 },
    { id: 'ds-5', name: 'HR Executive', code: 'HRE', level: 4 },
  ],
  jobGrades: [
    { id: 'jg-1', name: 'Executive Band (L1)', code: 'BAND-E' },
    { id: 'jg-2', name: 'Senior Technical Band (L2)', code: 'BAND-T2' },
    { id: 'jg-3', name: 'Mid Professional (L3)', code: 'BAND-M1' },
  ],
};

export default function OrganizationPage() {
  const [activeTab, setActiveTab] = useState<'departments' | 'designations' | 'branches' | 'grades'>('departments');
  const [data, setData] = useState(FALLBACK_DATA);
  const [isLoading, setIsLoading] = useState(false);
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
      if (res && res.departments && res.departments.length > 0) {
        setData(res);
      } else {
        setData(FALLBACK_DATA);
      }
    } catch {
      setData(FALLBACK_DATA);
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
      setError(err.message || 'Creation failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681] dark:text-[#9cb4ae]">
            Organization <span className="mx-1">/</span> <span className="text-[#17333A] dark:text-[#e6f0ed] font-semibold">Master Setup</span>
          </p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Organization Master
          </h1>
          <p className="text-xs text-[#708681] dark:text-[#9cb4ae] mt-0.5">
            Manage company departments, hierarchical designations, branch offices, and job grades.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold shadow-sm shadow-[#2563EB]/20 transition flex items-center space-x-1.5"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>
            {activeTab === 'departments' && 'Add Department'}
            {activeTab === 'designations' && 'Add Designation'}
            {activeTab === 'branches' && 'Add Branch'}
            {activeTab === 'grades' && 'Add Job Grade'}
          </span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#D8E0D8] dark:border-[#233e3b] pb-2">
        <button
          onClick={() => setActiveTab('departments')}
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'departments'
              ? 'bg-[#2563EB] text-white shadow-xs'
              : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white hover:bg-[#EFF6FF] dark:hover:bg-[#1a2f30]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Departments ({data?.departments?.length ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('designations')}
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'designations'
              ? 'bg-[#2563EB] text-white shadow-xs'
              : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white hover:bg-[#EFF6FF] dark:hover:bg-[#1a2f30]'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Designations ({data?.designations?.length ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('branches')}
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'branches'
              ? 'bg-[#2563EB] text-white shadow-xs'
              : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white hover:bg-[#EFF6FF] dark:hover:bg-[#1a2f30]'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Branches ({data?.branches?.length ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('grades')}
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'grades'
              ? 'bg-[#2563EB] text-white shadow-xs'
              : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white hover:bg-[#EFF6FF] dark:hover:bg-[#1a2f30]'
          }`}
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>Job Grades ({data?.jobGrades?.length ?? 0})</span>
        </button>
      </div>

      {/* Content Container */}
      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-[#708681]">
            <Loader2 className="w-8 h-8 animate-spin text-[#2563EB] mb-2" />
            <p className="text-xs font-mono">Loading records...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            {activeTab === 'departments' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Department Name</th>
                    <th className="px-5 py-3">Head of Department</th>
                    <th className="px-5 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
                  {data?.departments?.map((dept: any) => (
                    <tr key={dept.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                      <td className="px-5 py-3.5 font-mono text-[#708681] dark:text-[#9cb4ae] font-semibold">{dept.code}</td>
                      <td className="px-5 py-3.5 font-bold text-[#17333A] dark:text-[#e6f0ed]">{dept.name}</td>
                      <td className="px-5 py-3.5 text-[#708681] dark:text-[#9cb4ae]">
                        {dept.headEmployee
                          ? `${dept.headEmployee.firstName} ${dept.headEmployee.lastName}`
                          : '— None assigned —'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#EFF6FF] text-[#2563EB] font-semibold">
                          ACTIVE
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'designations' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Designation Title</th>
                    <th className="px-5 py-3">Hierarchy Level</th>
                    <th className="px-5 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
                  {data?.designations?.map((des: any) => (
                    <tr key={des.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                      <td className="px-5 py-3.5 font-mono text-[#708681] dark:text-[#9cb4ae] font-semibold">{des.code}</td>
                      <td className="px-5 py-3.5 font-bold text-[#17333A] dark:text-[#e6f0ed]">{des.name}</td>
                      <td className="px-5 py-3.5 font-mono text-[#2563EB] dark:text-[#60A5FA] font-bold">Level {des.level}</td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#EFF6FF] text-[#2563EB] font-semibold">
                          ACTIVE
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'branches' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Branch Location</th>
                    <th className="px-5 py-3">City & State</th>
                    <th className="px-5 py-3 text-right">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
                  {data?.branches?.map((br: any) => (
                    <tr key={br.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                      <td className="px-5 py-3.5 font-mono text-[#708681] dark:text-[#9cb4ae] font-semibold">{br.code}</td>
                      <td className="px-5 py-3.5 font-bold text-[#17333A] dark:text-[#e6f0ed]">{br.name}</td>
                      <td className="px-5 py-3.5 text-[#708681] dark:text-[#9cb4ae] font-mono">{br.city}, {br.state}</td>
                      <td className="px-5 py-3.5 text-right">
                        {br.isHeadquarters ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#0F172A] text-[#60A5FA] font-bold">
                            HEADQUARTERS
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#F3F2EA] text-[#708681] font-medium">
                            REGIONAL HUB
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'grades' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Job Grade Band</th>
                    <th className="px-5 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
                  {data?.jobGrades?.map((jg: any) => (
                    <tr key={jg.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                      <td className="px-5 py-3.5 font-mono text-[#708681] dark:text-[#9cb4ae] font-semibold">{jg.code}</td>
                      <td className="px-5 py-3.5 font-bold text-[#17333A] dark:text-[#e6f0ed]">{jg.name}</td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#EFF6FF] text-[#2563EB] font-semibold">
                          ACTIVE
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {/* Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-2xl w-full max-w-md p-6 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D8E0D8] dark:border-[#233e3b]">
              <h3 className="text-base font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
                {activeTab === 'departments' && 'Create Department'}
                {activeTab === 'designations' && 'Create Designation'}
                {activeTab === 'branches' && 'Create Branch'}
                {activeTab === 'grades' && 'Create Job Grade'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#708681] hover:text-[#17333A] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
              {activeTab === 'departments' && (
                <>
                  <div>
                    <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                      Department Name
                    </label>
                    <input
                      required
                      type="text"
                      value={deptForm.name}
                      onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                      placeholder="e.g. Finance & Accounting"
                      className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                      Department Code
                    </label>
                    <input
                      required
                      type="text"
                      value={deptForm.code}
                      onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. FIN"
                      className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </>
              )}

              {activeTab === 'designations' && (
                <>
                  <div>
                    <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                      Designation Title
                    </label>
                    <input
                      required
                      type="text"
                      value={desigForm.name}
                      onChange={(e) => setDesigForm({ ...desigForm, name: e.target.value })}
                      placeholder="e.g. Senior Product Manager"
                      className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                      Designation Code
                    </label>
                    <input
                      required
                      type="text"
                      value={desigForm.code}
                      onChange={(e) => setDesigForm({ ...desigForm, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. SPM"
                      className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                      Hierarchy Level (1 = Top)
                    </label>
                    <input
                      required
                      type="number"
                      min={1}
                      max={10}
                      value={desigForm.level}
                      onChange={(e) => setDesigForm({ ...desigForm, level: parseInt(e.target.value) || 1 })}
                      className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </>
              )}

              {activeTab === 'branches' && (
                <>
                  <div>
                    <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                      Branch Name
                    </label>
                    <input
                      required
                      type="text"
                      value={branchForm.name}
                      onChange={(e) => setBranchForm({ ...branchForm, name: e.target.value })}
                      placeholder="e.g. Hyderabad Innovation Center"
                      className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                        City
                      </label>
                      <input
                        required
                        type="text"
                        value={branchForm.city}
                        onChange={(e) => setBranchForm({ ...branchForm, city: e.target.value })}
                        placeholder="e.g. Hyderabad"
                        className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="block text-[#17333A] dark:text-[#e6f0ed] font-medium mb-1">
                        State
                      </label>
                      <input
                        required
                        type="text"
                        value={branchForm.state}
                        onChange={(e) => setBranchForm({ ...branchForm, state: e.target.value })}
                        placeholder="e.g. Telangana"
                        className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-[#D8E0D8] dark:border-[#233e3b]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] hover:text-[#17333A] dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold transition flex items-center space-x-1.5"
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
