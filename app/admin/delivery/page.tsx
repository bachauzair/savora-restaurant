"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Truck, MapPin, Clock, DollarSign, CheckCircle2, XCircle, Plus } from "lucide-react";

export default function AdminDeliveryPage() {
  const [deliveryEnabled, setDeliveryEnabled] = useState(true);

  const [zones, setZones] = useState([
    { id: 1, name: "Zone 1: Foodville Downtown & Historic District", radius: "0 - 3 miles", fee: 0, minOrder: 15, eta: "20-30 min", status: "Active" },
    { id: 2, name: "Zone 2: Midtown & Tech Innovation Center", radius: "3 - 6 miles", fee: 4.50, minOrder: 25, eta: "30-40 min", status: "Active" },
    { id: 3, name: "Zone 3: Riverfront & South Suburbs", radius: "6 - 10 miles", fee: 6.50, minOrder: 35, eta: "40-50 min", status: "Active" },
    { id: 4, name: "Zone 4: North Foothills (Extended)", radius: "10 - 15 miles", fee: 9.00, minOrder: 50, eta: "50-60 min", status: "Active" },
  ]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark">Delivery &amp; Logistics Zones</h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Configure delivery perimeters, estimated transit times, minimum orders, and dispatch fees.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-mutedText">Online Delivery Status:</span>
            <button
              onClick={() => setDeliveryEnabled(!deliveryEnabled)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                deliveryEnabled
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {deliveryEnabled ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              <span>{deliveryEnabled ? "Delivery Open" : "Delivery Paused"}</span>
            </button>
          </div>
        </div>

        {/* Zones List */}
        <div className="bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-primaryDark">Configured Delivery Zones</h3>
            <span className="text-xs text-mutedText">4 Active Dispatch Perimeters</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Zone Perimeter</th>
                  <th className="p-4">Delivery Radius</th>
                  <th className="p-4">Standard Fee</th>
                  <th className="p-4">Min Order</th>
                  <th className="p-4">Estimated Transit</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {zones.map((zone) => (
                  <tr key={zone.id} className="hover:bg-warmCream/20 transition-colors">
                    <td className="p-4 font-bold text-primaryDark flex items-center gap-2">
                      <MapPin size={15} className="text-terracotta flex-shrink-0" />
                      <span>{zone.name}</span>
                    </td>
                    <td className="p-4 text-secondaryDark font-medium">{zone.radius}</td>
                    <td className="p-4 font-bold text-terracotta">
                      {zone.fee === 0 ? "FREE" : `$${zone.fee.toFixed(2)}`}
                    </td>
                    <td className="p-4 text-secondaryDark">${zone.minOrder.toFixed(2)}</td>
                    <td className="p-4 text-mutedText">
                      <span className="flex items-center gap-1">
                        <Clock size={13} className="text-terracotta" />
                        {zone.eta}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-800 font-bold text-[10px] uppercase">
                        {zone.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
