"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { UserCog, Plus, ShieldCheck, ChefHat, CheckCircle2, XCircle } from "lucide-react";

export default function AdminStaffPage() {
  const [staffList, setStaffList] = useState([
    { id: 1, name: "Alessandro Bellini", email: "admin@savora.com", role: "Owner & General Manager", pin: "9021", status: "Active" },
    { id: 2, name: "Marco Rossi", email: "chef@savora.com", role: "Head Chef / Kitchen Line 1", pin: "4420", status: "Active" },
    { id: 3, name: "Lucia Moretti", email: "lucia.m@savora.com", role: "Sous Chef / Grill Station", pin: "1182", status: "Active" },
    { id: 4, name: "Matteo Conti", email: "matteo.c@savora.com", role: "Front-of-House Lead", pin: "3033", status: "Active" },
    { id: 5, name: "Giulia Ricci", email: "giulia.r@savora.com", role: "Head Sommelier & Host", pin: "5512", status: "Active" },
  ]);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState("Kitchen Staff");

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    setStaffList([
      ...staffList,
      {
        id: Date.now(),
        name: newName.trim(),
        email: newEmail.trim(),
        role: newRole,
        pin: Math.floor(1000 + Math.random() * 9000).toString(),
        status: "Active",
      },
    ]);
    setNewName("");
    setNewEmail("");
  };

  const toggleStaffStatus = (id: number) => {
    setStaffList(
      staffList.map((s) =>
        s.id === id ? { ...s, status: s.status === "Active" ? "Disabled" : "Active" } : s
      )
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primaryDark">Staff &amp; Role Management</h1>
          <p className="text-xs sm:text-sm text-mutedText mt-1">
            Authorize restaurant staff roles, manage kitchen station access, and POS PIN numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Staff Table */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg text-primaryDark">Active Team Members</h3>
              <span className="text-xs text-mutedText">{staffList.length} Accounts</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-4">Staff Member</th>
                    <th className="p-4">Assigned Role</th>
                    <th className="p-4">Staff PIN</th>
                    <th className="p-4">Access Status</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {staffList.map((staff) => (
                    <tr key={staff.id} className="hover:bg-warmCream/20 transition-colors">
                      <td className="p-4">
                        <p className="font-bold text-primaryDark text-sm">{staff.name}</p>
                        <p className="text-[11px] text-mutedText">{staff.email}</p>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full bg-warmCream text-secondaryDark font-medium border border-[#E9E2D9]">
                          {staff.role}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-secondaryDark">
                        {staff.pin}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase ${
                            staff.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {staff.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => toggleStaffStatus(staff.id)}
                          className="text-xs text-stone-500 hover:text-primaryDark underline font-medium"
                        >
                          {staff.status === "Active" ? "Deactivate" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Staff Form */}
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm h-fit space-y-4">
            <h3 className="font-serif font-bold text-xl text-primaryDark">Add Staff Member</h3>
            <p className="text-xs text-mutedText">
              Grant dashboard or Kitchen Display System permissions to a new team member.
            </p>

            <form onSubmit={handleAddStaff} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Antonio Rossi"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1.5">Staff Email *</label>
                <input
                  type="email"
                  required
                  placeholder="antonio@savora.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1.5">Assigned Role</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                >
                  <option value="Administrator">Administrator (Full Access)</option>
                  <option value="Kitchen Staff">Kitchen Staff (KDS Only)</option>
                  <option value="Front-of-House">Order &amp; Floor Staff</option>
                  <option value="Delivery Driver">Delivery Driver</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Plus size={16} /> Add Team Member
              </button>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
