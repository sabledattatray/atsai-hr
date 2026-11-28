'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiRequest } from '../../../../lib/api-client';
import {
  User,
  Building2,
  CreditCard,
  Key,
  ArrowLeft,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export default function NewEmployeePage() {
  const router = useRouter();
  const [meta, setMeta] = useState<any>(null);
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    // Personal
    employeeNumber: '',
    firstName: '',
    lastName: '',
    workEmail: '',
    personalEmail: '',
    phone: '',
    dateOfBirth: '',
    gender: 'MALE',
    maritalStatus: 'SINGLE',
    bloodGroup: 'O+',

    // Employment
    joiningDate: new Date().toISOString().split('T')[0],
    status: 'PROBATION',
    employmentType: 'FULL_TIME',
    workModel: 'ON_SITE',
    departmentId: '',
    designationId: '',
    branchId: '',
    jobGradeId: '',
    reportingManagerId: '',
    probationDurationDays: 90,
    noticePeriodDays: 30,

    // Indian Statutory
    panNumber: '',
    aadhaarNumber: '',
    uanNumber: '',
    taxRegime: 'NEW',

    // Bank Details
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',

    // Portal login
    createUserAccount: true,
    userPassword: 'Nexora@Employee123',
  });

  useEffect(() => {
    async function loadMeta() {
      try {
        const [orgMeta, empList] = await Promise.all([
          apiRequest('/organisations/meta'),
          apiRequest('/employees?limit=100'),
        ]);
        setMeta(orgMeta);
        setEmployees(empList.items || []);
        if (orgMeta.departments?.[0]) setForm((f) => ({ ...f, departmentId: orgMeta.departments[0].id }));
        if (orgMeta.designations?.[0]) setForm((f) => ({ ...f, designationId: orgMeta.designations[0].id }));
        if (orgMeta.branches?.[0]) setForm((f) => ({ ...f, branchId: orgMeta.branches[0].id }));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadMeta();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const payload: any = {
        ...form,
        panNumber: form.panNumber.trim() || undefined,
        uanNumber: form.uanNumber.trim() || undefined,
        ifscCode: form.ifscCode.trim() || undefined,
        personalEmail: form.personalEmail.trim() || undefined,
        reportingManagerId: form.reportingManagerId || undefined,
      };

      await apiRequest('/employees', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      router.push('/employees');
    } catch (err: any) {
      setError(err.message || 'Failed to create employee');
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-2" />
        <p className="text-sm">Loading form master data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Link
          href="/employees"
          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Create Employee Record</h1>
          <p className="text-sm text-slate-400">Add an employee to the Employee Information System.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Personal Information */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <User className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold text-white">Personal & Contact Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Employee Number *</label>
              <input
                type="text"
                required
                name="employeeNumber"
                value={form.employeeNumber}
                onChange={handleChange}
                placeholder="e.g. NEX-0005"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">First Name *</label>
              <input
                type="text"
                required
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First Name"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Last Name *</label>
              <input
                type="text"
                required
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Work Email *</label>
              <input
                type="email"
                required
                name="workEmail"
                value={form.workEmail}
                onChange={handleChange}
                placeholder="name@company.com"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Personal Email</label>
              <input
                type="email"
                name="personalEmail"
                value={form.personalEmail}
                onChange={handleChange}
                placeholder="personal@gmail.com"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Employment & Organisation */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold text-white">Employment & Hierarchy</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Joining Date *</label>
              <input
                type="date"
                required
                name="joiningDate"
                value={form.joiningDate}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Department</label>
              <select
                name="departmentId"
                value={form.departmentId}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Select Department</option>
                {meta?.departments?.map((d: any) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Designation</label>
              <select
                name="designationId"
                value={form.designationId}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Select Designation</option>
                {meta?.designations?.map((d: any) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Branch Location</label>
              <select
                name="branchId"
                value={form.branchId}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Select Branch</option>
                {meta?.branches?.map((b: any) => (
                  <option key={b.id} value={b.id}>{b.name} ({b.city})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Reporting Manager</label>
              <select
                name="reportingManagerId"
                value={form.reportingManagerId}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="">None (Top-Level Executive)</option>
                {employees.map((e: any) => (
                  <option key={e.id} value={e.id}>
                    {e.firstName} {e.lastName} ({e.employeeNumber})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Employment Type</label>
              <select
                name="employmentType"
                value={form.employmentType}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERN">Intern</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Indian Statutory & Bank Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <CreditCard className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold text-white">Indian Statutory & Bank Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">PAN Number</label>
              <input
                type="text"
                name="panNumber"
                value={form.panNumber}
                onChange={handleChange}
                placeholder="ABCDE1234F"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm font-mono uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">UAN (PF Number)</label>
              <input
                type="text"
                name="uanNumber"
                value={form.uanNumber}
                onChange={handleChange}
                placeholder="100987654321"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Tax Regime</label>
              <select
                name="taxRegime"
                value={form.taxRegime}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="NEW">New Tax Regime (Default)</option>
                <option value="OLD">Old Tax Regime</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Bank Name</label>
              <input
                type="text"
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                placeholder="e.g. HDFC Bank"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Account Number</label>
              <input
                type="text"
                name="accountNumber"
                value={form.accountNumber}
                onChange={handleChange}
                placeholder="50100234567890"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">IFSC Code</label>
              <input
                type="text"
                name="ifscCode"
                value={form.ifscCode}
                onChange={handleChange}
                placeholder="HDFC0000123"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm font-mono uppercase"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Portal Login Credentials */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Key className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold text-white">Employee Self-Service Access</h2>
          </div>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              name="createUserAccount"
              checked={form.createUserAccount}
              onChange={handleChange}
              className="w-4 h-4 rounded text-indigo-600 bg-slate-950 border-slate-800"
            />
            <span className="text-sm text-slate-300">
              Provision employee portal login account using work email
            </span>
          </label>

          {form.createUserAccount && (
            <div className="max-w-md pt-2">
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Initial Password</label>
              <input
                type="text"
                name="userPassword"
                value={form.userPassword}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-3.5 py-2 text-sm font-mono"
              />
              <p className="text-[11px] text-slate-500 mt-1">Employee will use this to sign into the self-service portal.</p>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-4">
          <Link
            href="/employees"
            className="px-5 py-2.5 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-lg text-sm font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold shadow-lg shadow-indigo-600/30 flex items-center space-x-2 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Save & Onboard Employee</span>
          </button>
        </div>
      </form>
    </div>
  );
}
