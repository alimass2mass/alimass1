import React, { useState } from 'react';
import { translations } from '../translations';
import { UserProfile, ActivityLog, Role, SubscriptionStatus } from '../types';
import { Users, Activity, BarChart4, Moon, Sun, ToggleLeft, ShieldAlert, Award, Star, RefreshCw } from 'lucide-react';

interface AdminPanelProps {
  lang: 'en' | 'ar';
  usersList: UserProfile[];
  activityLogs: ActivityLog[];
  onToggleSubscription: (userId: string, currentStatus: SubscriptionStatus) => void;
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  usersList,
  activityLogs,
  onToggleSubscription,
  onBack
}) => {
  const getLocalized = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  const isRtl = lang === 'ar';

  // Statistics summaries
  const totalUsers = usersList.length;
  const premiumUsers = usersList.filter(u => u.subscriptionStatus === 'premium').length;
  const totalSummaries = usersList.reduce((acc, u) => acc + (u.summaryCount || 0), 0);

  return (
    <div className={`space-y-8 ${isRtl ? 'rtl text-right' : 'ltr text-left'}`} id="admin-hub-container">
      {/* Platform Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-705 pb-6">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <ShieldAlert className="w-7 h-7 text-indigo-400" />
            <span>{getLocalized("adminDashboard")}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar'
              ? "إدارة العمليات، ترقيات الطلاب والاطلاع المباشر على نشاط تسجيل الدخول والخروج في العراق."
              : "Overview platform telemetry, toggle student pricing, and review secure login audit lines."}
          </p>
        </div>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold rounded-lg border border-slate-700 transition-all cursor-pointer"
          id="back-admin-btn"
        >
          {lang === 'ar' ? "العودة للرئيسية" : "Go to Terminal"}
        </button>
      </div>

      {/* Admin Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="stats-grid">
        {/* Total Registered Profile */}
        <div className="p-6 rounded-2xl border border-slate-700/50 bg-slate-800/20 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold">{getLocalized("totalUsersLabel")}</span>
            <h3 className="text-3xl font-extrabold text-white mt-2 font-mono">
              {totalUsers}
            </h3>
          </div>
          <div className="p-3 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Total summaries generated */}
        <div className="p-6 rounded-2xl border border-slate-700/50 bg-slate-800/20 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold">{getLocalized("totalSummariesLabel")}</span>
            <h3 className="text-3xl font-extrabold text-white mt-2 font-mono">
              {totalSummaries}
            </h3>
          </div>
          <div className="p-3 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
            <BarChart4 className="w-6 h-6" />
          </div>
        </div>

        {/* Premium Accounts status */}
        <div className="p-6 rounded-2xl border border-slate-700/50 bg-slate-800/20 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold">{getLocalized("premiumUsersLabel")}</span>
            <h3 className="text-3xl font-extrabold text-white mt-2 font-mono">
              {premiumUsers}
            </h3>
          </div>
          <div className="p-3 rounded-xl bg-amber-600/10 border border-amber-500/20 text-amber-400">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Database Split Section: Users vs Telemetry logs */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8" id="admin-split-tables">
        {/* Users Control Board */}
        <div className="xl:col-span-7 space-y-4" id="registered-accounts-card">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-violet-400" />
            <span>{getLocalized("usersList")}</span>
          </h3>
          
          <div className="overflow-x-auto border border-slate-700/40 rounded-xl bg-slate-800/15 backdrop-blur-xs">
            <table className="w-full text-xs text-left" id="users-admin-table">
              <thead className="bg-slate-800/50 text-slate-400 border-b border-slate-700/40">
                <tr>
                  <th className="p-4">{lang === 'ar' ? "الطالب / المستخدم" : "Student Email"}</th>
                  <th className="p-4">{lang === 'ar' ? "الباقة" : "Pricing status"}</th>
                  <th className="p-4">{lang === 'ar' ? "التلخيصات" : "Summaries Count"}</th>
                  <th className="p-4 text-center">{getLocalized("actionUpgrade")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {usersList.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-slate-500">
                      {lang === 'ar' ? "لا يوجد حسابات مسجلة بعد" : "No registers."}
                    </td>
                  </tr>
                ) : (
                  usersList.map((usr) => (
                    <tr key={usr.uid} className="hover:bg-slate-750/30">
                      <td className="p-4">
                        <div>
                          <div className="font-bold text-white">{usr.displayName || usr.email.split('@')[0]}</div>
                          <div className="text-[10px] text-slate-400">{usr.email}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          usr.subscriptionStatus === 'premium'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-slate-700/30 text-slate-400'
                        }`}>
                          {usr.subscriptionStatus === 'premium' ? (lang === 'ar' ? "مميز" : "PREMIUM") : (lang === 'ar' ? "مجاني" : "FREE")}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-center sm:text-left">{usr.summaryCount || 0}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => onToggleSubscription(usr.uid, usr.subscriptionStatus)}
                          className={`px-3 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                            usr.subscriptionStatus === 'premium'
                              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                              : 'bg-violet-600 hover:bg-violet-500 text-white'
                          }`}
                        >
                          {usr.subscriptionStatus === 'premium' 
                            ? (lang === 'ar' ? "تنزيل لمجاني" : "Demote to Free")
                            : (lang === 'ar' ? "ترقية لمميز" : "Grant Premium")}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Entry / Exit Activity Telemetry lines */}
        <div className="xl:col-span-5 space-y-4" id="telemetry-log-card">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-1.5 justify-between">
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>{getLocalized("telemetryTitle")}</span>
            </span>
          </h3>

          <div className="border border-slate-700/40 rounded-xl bg-slate-800/15 p-4 max-h-[400px] overflow-y-auto space-y-3 scrollbar-thin" id="logs-container">
            {activityLogs.length === 0 ? (
              <div className="text-center text-slate-500 py-12 text-xs">
                {lang === 'ar' ? "لا يوجد حركات نشاط للداخلين حالياً" : "Awaiting user sign-ins..."}
              </div>
            ) : (
              activityLogs.map((log) => {
                const isSignIn = log.action === 'login';
                const isSignOut = log.action === 'logout';
                const isSummary = log.action === 'generate_summary';

                let actionBadge = "ℹ️ UNKNOWN";
                let actionColor = "bg-slate-800 text-slate-300";

                if (isSignIn) {
                  actionBadge = lang === 'ar' ? "⬇️ تسجيل دخول" : "⬇️ SIGN IN";
                  actionColor = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
                } else if (isSignOut) {
                  actionBadge = lang === 'ar' ? "⬆️ تسجيل خروج" : "⬆️ SIGN OUT";
                  actionColor = "bg-rose-500/10 text-rose-400 border border-rose-500/20";
                } else if (isSummary) {
                  actionBadge = lang === 'ar' ? "⚙️ توليد ملخص" : "⚙️ SUMMARY";
                  actionColor = "bg-violet-500/10 text-violet-400 border border-violet-500/20";
                }

                return (
                  <div key={log.id} className="p-3 rounded-lg border border-slate-750 bg-slate-800/45 text-[11px] leading-relaxed transition-colors hover:border-slate-700">
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${actionColor}`}>
                        {actionBadge}
                      </span>
                      <span className="font-mono text-[9px] text-slate-500">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="font-bold text-slate-200">
                      👤 {log.email}
                    </div>
                    {log.details && (
                      <p className="text-slate-400 mt-1 pl-1 line-clamp-1">
                        👉 {log.details}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
