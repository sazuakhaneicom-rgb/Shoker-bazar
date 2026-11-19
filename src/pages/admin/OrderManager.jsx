import { useState } from 'react';
import {
  Search,
  CheckCircle2,
  XCircle,
  Edit3,
  Trash2,
  Plus,
  Download,
  X,
  Save,
  MapPin,
  FileText,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import DigitalInvoice from '../../components/order/DigitalInvoice';

const STATUS_OPTIONS = [
  { value: 'pending', label: 'পেন্ডিং', badge: 'bg-amber-100 text-amber-800' },
  { value: 'confirmed', label: 'রিসিভড / কনফার্মড', badge: 'bg-blue-100 text-blue-800' },
  { value: 'processing', label: 'প্রসেসিং', badge: 'bg-indigo-100 text-indigo-800' },
  { value: 'shipped', label: 'ডেলিভারিতে', badge: 'bg-purple-100 text-purple-800' },
  { value: 'delivered', label: 'ডেলিভারি সম্পন্ন', badge: 'bg-emerald-100 text-emerald-800' },
  { value: 'cancelled', label: 'বাতিল', badge: 'bg-red-100 text-red-700' },
];

export default function OrderManager() {
  const { orders, products, settings, updateOrderStatus, updateOrder, deleteOrder, placeOrder } = useStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editingOrder, setEditingOrder] = useState(null);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Manual Order State
  const [newOrder, setNewOrder] = useState({
    customerName: '',
    phone: '',
    address: '',
    shippingArea: 'insideDhaka',
    productId: products[0]?.id || '',
    quantity: 1,
    notes: '',
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const filtered = orders.filter((o) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.phone.includes(q) ||
      (o.address || '').toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    const subtotalNum = Number(editingOrder.subtotal) || 0;
    const shipNum = Number(editingOrder.shippingCharge) || 0;
    const discNum = Number(editingOrder.discount) || 0;
    const computedTotal = Math.max(0, subtotalNum + shipNum - discNum);

    updateOrder(editingOrder.id, {
      customerName: editingOrder.customerName,
      phone: editingOrder.phone,
      email: editingOrder.email,
      address: editingOrder.address,
      shippingArea: editingOrder.shippingArea,
      shippingCharge: shipNum,
      discount: discNum,
      total: computedTotal,
      status: editingOrder.status,
      paymentStatus: editingOrder.paymentStatus || 'unpaid',
      notes: editingOrder.notes,
      cancelReason: editingOrder.cancelReason || '',
    });
    setEditingOrder(null);
    showToast(`অর্ডার #${editingOrder.id} সফলভাবে আপডেট হয়েছে!`);
  };

  const handleCreateManualOrder = (e) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === newOrder.productId) || products[0];
    if (!prod) return;
    const qty = Math.max(1, Number(newOrder.quantity));
    const sub = prod.price * qty;
    const ship =
      newOrder.shippingArea === 'insideDhaka'
        ? settings.deliveryCharge.insideDhaka
        : settings.deliveryCharge.outsideDhaka;

    const created = placeOrder({
      customerName: newOrder.customerName.trim(),
      phone: newOrder.phone.trim(),
      email: 'demo@gmail.com',
      address: newOrder.address.trim(),
      shippingArea: newOrder.shippingArea,
      shippingCharge: ship,
      paymentMethod: 'cod',
      status: 'confirmed',
      items: [
        {
          productId: prod.id,
          name: prod.name,
          price: prod.price,
          quantity: qty,
          image: prod.images?.[0] || '',
          selectedVariants: {},
        },
      ],
      subtotal: sub,
      discount: 0,
      total: sub + ship,
      notes: newOrder.notes.trim(),
    });
    setCreateOpen(false);
    setNewOrder({
      customerName: '',
      phone: '',
      address: '',
      shippingArea: 'insideDhaka',
      productId: products[0]?.id || '',
      quantity: 1,
      notes: '',
    });
    showToast(`নতুন অর্ডার #${created.id} তৈরি হয়েছে!`);
  };

  const handleExportCsv = () => {
    const header = ['Order ID', 'Customer', 'Phone', 'Address', 'Total', 'Status', 'Payment'];
    const rows = filtered.map((o) => [
      o.id,
      `"${(o.customerName || '').replace(/"/g, '""')}"`,
      o.phone,
      `"${(o.address || '').replace(/"/g, '""')}"`,
      o.total,
      o.status,
      o.paymentStatus || 'unpaid',
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shokher-bazar-orders.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            সুপার অর্ডার ম্যানেজমেন্ট ({filtered.length})
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            অর্ডার রিসিভ, বাতিল, ঠিকানা পরিবর্তন ও পেমেন্ট স্ট্যাটাস নিয়ন্ত্রণ করুন
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="অর্ডার আইডি, ফোন বা ঠিকানা..."
              className="pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:border-[#e90707] outline-none"
            />
          </div>

          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-xs sm:text-sm font-bold text-gray-800"
          >
            <Download size={15} /> CSV এক্সপোর্ট
          </button>

          <button
            onClick={() => setCreateOpen(true)}
            className="btn-primary py-2 px-4 text-xs sm:text-sm"
          >
            <Plus size={16} /> ম্যানুয়াল অর্ডার
          </button>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
            statusFilter === 'all'
              ? 'bg-[#e90707] text-white'
              : 'bg-white border border-gray-200 text-gray-700 hover:border-[#e90707]'
          }`}
        >
          সব অর্ডার ({orders.length})
        </button>
        {STATUS_OPTIONS.map((st) => {
          const count = orders.filter((o) => o.status === st.value).length;
          return (
            <button
              key={st.value}
              onClick={() => setStatusFilter(st.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                statusFilter === st.value
                  ? 'bg-[#e90707] text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-[#e90707]'
              }`}
            >
              {st.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
              <tr>
                <th className="px-5 py-3.5">অর্ডার আইডি</th>
                <th className="px-5 py-3.5">গ্রাহক</th>
                <th className="px-5 py-3.5">ডেলিভারি ঠিকানা</th>
                <th className="px-5 py-3.5">মোট ও পেমেন্ট</th>
                <th className="px-5 py-3.5">অর্ডার অবস্থা</th>
                <th className="px-5 py-3.5 text-right">দ্রুত অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((order) => {
                const statusInfo =
                  STATUS_OPTIONS.find((s) => s.value === order.status) || STATUS_OPTIONS[0];
                return (
                  <tr key={order.id} className="hover:bg-gray-50/70">
                    <td className="px-5 py-4 align-top">
                      <span className="font-extrabold text-[#e90707]">{order.id}</span>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString('bn-BD')}
                      </p>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <p className="font-bold text-gray-900">{order.customerName}</p>
                      <p className="text-xs text-gray-600">{order.phone}</p>
                    </td>
                    <td className="px-5 py-4 align-top max-w-xs">
                      <p className="text-xs sm:text-sm text-gray-800 flex items-start gap-1">
                        <MapPin size={13} className="text-[#e90707] shrink-0 mt-0.5" />
                        <span>{order.address}</span>
                      </p>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        {order.shippingArea === 'insideDhaka' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'}
                      </p>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <span className="font-extrabold text-gray-900">৳{order.total}</span>
                      <span
                        className={`block w-fit mt-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                          order.paymentStatus === 'paid'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {order.paymentStatus === 'paid' ? 'Paid' : 'Unpaid (COD)'}
                      </span>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <select
                        value={order.status}
                        onChange={(e) => {
                          updateOrderStatus(order.id, e.target.value);
                          showToast(`অর্ডার #${order.id} স্ট্যাটাস আপডেট হয়েছে`);
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border border-gray-200 outline-none focus:border-[#e90707] ${statusInfo.badge}`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s.value} value={s.value} className="bg-white text-gray-900">
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 align-top text-right whitespace-nowrap space-x-1.5">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => {
                            updateOrderStatus(order.id, 'confirmed');
                            showToast(`অর্ডার #${order.id} রিসিভ করা হয়েছে!`);
                          }}
                          title="অর্ডার রিসিভ করুন"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          <CheckCircle2 size={13} /> রিসিভ
                        </button>
                      )}
                      {order.status !== 'cancelled' && order.status !== 'delivered' && (
                        <button
                          onClick={() => {
                            updateOrderStatus(order.id, 'cancelled', 'অ্যাডমিন দ্বারা বাতিল');
                            showToast(`অর্ডার #${order.id} বাতিল করা হয়েছে`);
                          }}
                          title="অর্ডার বাতিল করুন"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold transition"
                        >
                          <XCircle size={13} /> বাতিল
                        </button>
                      )}
                      <button
                        onClick={() => setInvoiceOrder(order)}
                        title="ডিজিটাল ইনভয়েস ও ইমেইল মেমো"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-500 text-amber-800 hover:text-white text-xs font-bold transition"
                      >
                        <FileText size={13} /> মেমো
                      </button>
                      <button
                        onClick={() => setEditingOrder({ ...order })}
                        title="ঠিকানা ও তথ্য পরিবর্তন করুন"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-bold transition"
                      >
                        <Edit3 size={13} /> এডিট
                      </button>
                      <button
                        onClick={() => {
                          deleteOrder(order.id);
                          showToast(`অর্ডার #${order.id} মুছে ফেলা হয়েছে`);
                        }}
                        className="inline-flex p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
                        aria-label="Delete order"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Invoice Modal */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-5 sm:p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 print:hidden">
              <h3 className="font-extrabold text-lg text-gray-900">
                ডিজিটাল ইনভয়েস ও ক্যাশ মেমো — #{invoiceOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <DigitalInvoice order={invoiceOrder} />
          </div>
        </div>
      )}

      {/* Edit Order & Address Modal */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form
            onSubmit={handleSaveEdit}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-[#e90707]">
                অর্ডার এডিট করুন — #{editingOrder.id}
              </h3>
              <button type="button" onClick={() => setEditingOrder(null)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">গ্রাহকের নাম</label>
                <input
                  type="text"
                  required
                  value={editingOrder.customerName}
                  onChange={(e) => setEditingOrder({ ...editingOrder, customerName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">মোবাইল নম্বর</label>
                <input
                  type="tel"
                  required
                  value={editingOrder.phone}
                  onChange={(e) => setEditingOrder({ ...editingOrder, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                সম্পূর্ণ ডেলিভারি ঠিকানা (পরিবর্তনযোগ্য) *
              </label>
              <textarea
                rows={2}
                required
                value={editingOrder.address}
                onChange={(e) => setEditingOrder({ ...editingOrder, address: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">ডেলিভারি এলাকা</label>
                <select
                  value={editingOrder.shippingArea}
                  onChange={(e) => {
                    const area = e.target.value;
                    const charge =
                      area === 'insideDhaka'
                        ? settings.deliveryCharge.insideDhaka
                        : settings.deliveryCharge.outsideDhaka;
                    setEditingOrder({
                      ...editingOrder,
                      shippingArea: area,
                      shippingCharge: charge,
                    });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
                >
                  <option value="insideDhaka">ঢাকার ভিতরে</option>
                  <option value="outsideDhaka">ঢাকার বাইরে</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">অর্ডার স্ট্যাটাস</label>
                <select
                  value={editingOrder.status}
                  onChange={(e) => setEditingOrder({ ...editingOrder, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white font-bold"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">পেমেন্ট অবস্থা</label>
                <select
                  value={editingOrder.paymentStatus || 'unpaid'}
                  onChange={(e) => setEditingOrder({ ...editingOrder, paymentStatus: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
                >
                  <option value="unpaid">Unpaid (বাকি)</option>
                  <option value="paid">Paid (পরিশোধিত)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">সাবটোটাল (৳)</label>
                <input
                  type="number"
                  value={editingOrder.subtotal}
                  onChange={(e) => setEditingOrder({ ...editingOrder, subtotal: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">ডেলিভারি চার্জ (৳)</label>
                <input
                  type="number"
                  value={editingOrder.shippingCharge}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, shippingCharge: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">ছাড় (৳)</label>
                <input
                  type="number"
                  value={editingOrder.discount || 0}
                  onChange={(e) => setEditingOrder({ ...editingOrder, discount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            {editingOrder.status === 'cancelled' && (
              <div>
                <label className="block text-xs font-bold text-red-700 mb-1">বাতিলের কারণ</label>
                <input
                  type="text"
                  value={editingOrder.cancelReason || ''}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, cancelReason: e.target.value })
                  }
                  placeholder="গ্রাহকের অনুরোধে বাতিল..."
                  className="w-full px-3 py-2 border border-red-300 rounded-xl text-sm outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">অর্ডার নোট</label>
              <input
                type="text"
                value={editingOrder.notes || ''}
                onChange={(e) => setEditingOrder({ ...editingOrder, notes: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none"
              />
            </div>

            {/* Ordered Items Summary */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <p className="text-xs font-bold text-gray-600">অর্ডারকৃত পণ্য:</p>
              {editingOrder.items?.map((item, i) => (
                <div key={i} className="flex justify-between text-xs sm:text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-bold">৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                বাতিল
              </button>
              <button type="submit" className="btn-primary py-2 px-6 text-sm">
                <Save size={15} /> পরিবর্তন সেভ করুন
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Manual Order Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form
            onSubmit={handleCreateManualOrder}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">নতুন ম্যানুয়াল অর্ডার তৈরি</h3>
              <button type="button" onClick={() => setCreateOpen(false)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">গ্রাহকের নাম *</label>
                <input
                  type="text"
                  required
                  value={newOrder.customerName}
                  onChange={(e) => setNewOrder({ ...newOrder, customerName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">ফোন নম্বর *</label>
                <input
                  type="tel"
                  required
                  placeholder="01700000000"
                  value={newOrder.phone}
                  onChange={(e) => setNewOrder({ ...newOrder, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">ডেলিভারি ঠিকানা *</label>
              <textarea
                rows={2}
                required
                value={newOrder.address}
                onChange={(e) => setNewOrder({ ...newOrder, address: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">পণ্য নির্বাচন</label>
                <select
                  value={newOrder.productId}
                  onChange={(e) => setNewOrder({ ...newOrder, productId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (৳{p.price})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">পরিমাণ</label>
                <input
                  type="number"
                  min="1"
                  value={newOrder.quantity}
                  onChange={(e) => setNewOrder({ ...newOrder, quantity: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">ডেলিভারি এলাকা</label>
              <select
                value={newOrder.shippingArea}
                onChange={(e) => setNewOrder({ ...newOrder, shippingArea: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
              >
                <option value="insideDhaka">ঢাকার ভিতরে (৳{settings.deliveryCharge.insideDhaka})</option>
                <option value="outsideDhaka">ঢাকার বাইরে (৳{settings.deliveryCharge.outsideDhaka})</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                বাতিল
              </button>
              <button type="submit" className="btn-primary py-2 px-6 text-sm">
                অর্ডার তৈরি করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
