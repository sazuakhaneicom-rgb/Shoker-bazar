import { useState } from 'react';
import { Search, Users, Phone, MapPin } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function CustomerManager() {
  const { orders } = useStore();
  const [search, setSearch] = useState('');

  // Aggregate unique customers from orders
  const customerMap = new Map();
  orders.forEach((o) => {
    const key = o.phone || o.customerName;
    const existing = customerMap.get(key);
    const amount = o.status !== 'cancelled' ? Number(o.total || 0) : 0;
    if (existing) {
      existing.orderCount += 1;
      existing.totalSpent += amount;
      if (new Date(o.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = o.createdAt;
        existing.address = o.address;
      }
    } else {
      customerMap.set(key, {
        name: o.customerName,
        phone: o.phone,
        email: o.email || 'demo@gmail.com',
        address: o.address,
        orderCount: 1,
        totalSpent: amount,
        lastOrderDate: o.createdAt,
      });
    }
  });

  const customers = Array.from(customerMap.values()).filter((c) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (c.address || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 flex items-center gap-2">
            <Users size={22} className="text-[#e90707]" />
            গ্রাহক ডিরেক্টরি ({customers.length})
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            সকল অর্ডারকারী গ্রাহকের তালিকা, ঠিকানা ও মোট ক্রয়ের হিসাব
          </p>
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম, ফোন বা ঠিকানা খুঁজুন..."
            className="pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:border-[#e90707] outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
              <tr>
                <th className="px-5 py-3.5">গ্রাহকের নাম</th>
                <th className="px-5 py-3.5">যোগাযোগ</th>
                <th className="px-5 py-3.5">সর্বশেষ ঠিকানা</th>
                <th className="px-5 py-3.5">মোট অর্ডার</th>
                <th className="px-5 py-3.5">মোট ক্রয়</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-5 py-3.5 font-bold text-gray-900">{c.name}</td>
                  <td className="px-5 py-3.5">
                    <p className="text-xs font-bold text-gray-800 flex items-center gap-1">
                      <Phone size={12} className="text-[#e90707]" /> {c.phone}
                    </p>
                    <p className="text-xs text-gray-500">{c.email}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-gray-700 max-w-xs">
                    <span className="flex items-start gap-1">
                      <MapPin size={12} className="text-gray-400 shrink-0 mt-0.5" />
                      {c.address}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-bold">{c.orderCount}টি</td>
                  <td className="px-5 py-3.5 font-extrabold text-[#e90707]">৳{c.totalSpent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

