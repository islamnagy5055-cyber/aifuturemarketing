import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { ContactMessage, Locale, OrderStatus, ServiceOrder } from '../../types/agency';
import { filterOrdersByStatus } from '../../utils/agencyLogic';

const STATUS_OPTIONS: Array<{ value: OrderStatus; ar: string; en: string; cls: string }> = [
  { value: 'new', ar: 'جديد', en: 'New', cls: 'text-amber-300 border-amber-500/30 bg-amber-500/10' },
  { value: 'contacting', ar: 'قيد التواصل', en: 'Contacting', cls: 'text-sky-300 border-sky-500/30 bg-sky-500/10' },
  { value: 'in_progress', ar: 'قيد التنفيذ', en: 'In Progress', cls: 'text-indigo-300 border-indigo-500/30 bg-indigo-500/10' },
  { value: 'completed', ar: 'مكتمل', en: 'Completed', cls: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10' },
  { value: 'rejected', ar: 'مرفوض', en: 'Rejected', cls: 'text-red-300 border-red-500/30 bg-red-500/10' },
];

interface AdminOrdersTabProps {
  locale: Locale;
  orders: ServiceOrder[];
  messages: ContactMessage[];
  token: string;
  onRefresh: () => Promise<void>;
}

export function AdminOrdersTab({
  locale,
  orders,
  messages,
  token,
  onRefresh,
}: AdminOrdersTabProps) {
  const isAr = locale === 'ar';
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visibleOrders = filterOrdersByStatus(orders, statusFilter);

  const handleUpdateOrder = async (
    orderId: string,
    status?: OrderStatus,
    internalNotes?: string,
  ) => {
    setSavingId(orderId);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, internalNotes }),
      });
      if (!res.ok) throw new Error('Failed to update order');
      await onRefresh();
      setFeedback(isAr ? 'تم تحديث بيانات الطلب.' : 'Order updated.');
    } catch {
      setFeedback(isAr ? 'تعذر تحديث الطلب.' : 'Could not update order.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    setSavingId(orderId);
    try {
      await fetch(`/api/admin/orders/${orderId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      await onRefresh();
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    await fetch(`/api/admin/messages/${msgId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefresh();
  };

  return (
    <div className="space-y-10">
      {/* Orders Section */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">
            {isAr ? 'إدارة طلبات الخدمات' : 'Service Requests'} ({orders.length})
          </h2>
          {feedback && <span className="text-xs font-semibold text-emerald-400">{feedback}</span>}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-[#E5A93C] text-[#090A0F]'
                : 'bg-[#141720] text-slate-300 border border-white/10'
            }`}
          >
            {isAr ? 'الكل' : 'All'} ({orders.length})
          </button>
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatusFilter(opt.value)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                statusFilter === opt.value
                  ? 'bg-[#E5A93C] text-[#090A0F]'
                  : 'bg-[#141720] text-slate-300 border border-white/10'
              }`}
            >
              {isAr ? opt.ar : opt.en}
            </button>
          ))}
        </div>

        {visibleOrders.length === 0 ? (
          <div className="bg-[#11131B] border border-white/10 rounded-2xl p-8 text-center text-sm text-slate-400">
            {isAr ? 'لا توجد طلبات خدمات في هذا التصنيف حالياً.' : 'No orders in this status.'}
          </div>
        ) : (
          <div className="space-y-4">
            {visibleOrders.map((order) => {
              const statusMeta = STATUS_OPTIONS.find((s) => s.value === order.status) || STATUS_OPTIONS[0];
              const currentNote = notesDraft[order.id] ?? order.internalNotes;
              return (
                <div
                  key={order.id}
                  className="bg-[#11131B] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
                        <span className="font-mono tabular-nums text-[#E5A93C]">{order.id}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{order.createdAt.slice(0, 10)}</span>
                        <span aria-hidden="true">·</span>
                        <span className={`px-2 py-0.5 rounded border text-xs font-semibold ${statusMeta.cls}`}>
                          {isAr ? statusMeta.ar : statusMeta.en}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white">
                        {order.clientName} {order.companyName ? `— ${order.companyName}` : ''}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        <span dir="ltr">{order.phone}</span> · {order.email} ·{' '}
                        <span className="text-[#E5A93C]">{order.serviceTitle}</span> · {order.budget}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <label htmlFor={`status-${order.id}`} className="sr-only">
                        {isAr ? 'حالة الطلب' : 'Order Status'}
                      </label>
                      <select
                        id={`status-${order.id}`}
                        value={order.status}
                        disabled={savingId === order.id}
                        onChange={(e) =>
                          handleUpdateOrder(order.id, e.target.value as OrderStatus, currentNote)
                        }
                        className="bg-[#090A0F] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E5A93C]"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isAr ? opt.ar : opt.en}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeleteOrder(order.id)}
                        aria-label={`Delete order ${order.id}`}
                        className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 bg-[#090A0F] border border-white/5 rounded-xl p-3.5 leading-relaxed">
                    {order.details}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={currentNote}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({ ...prev, [order.id]: e.target.value }))
                      }
                      placeholder={isAr ? 'إضافة ملاحظة داخلية للفريق...' : 'Add internal team note...'}
                      className="flex-1 bg-[#090A0F] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#E5A93C]"
                    />
                    <button
                      type="button"
                      disabled={savingId === order.id}
                      onClick={() => handleUpdateOrder(order.id, order.status, currentNote)}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                    >
                      {isAr ? 'حفظ الملاحظة' : 'Save Note'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Contact Messages Section */}
      <section className="space-y-4 pt-6 border-t border-white/10">
        <h2 className="text-xl font-bold text-white">
          {isAr ? 'رسائل تواصل معنا' : 'Contact Messages'} ({messages.length})
        </h2>
        {messages.length === 0 ? (
          <div className="bg-[#11131B] border border-white/10 rounded-2xl p-8 text-center text-sm text-slate-400">
            {isAr ? 'لا توجد رسائل واردة حالياً.' : 'No contact messages yet.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="bg-[#11131B] border border-white/10 rounded-2xl p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-white">{msg.name}</div>
                    <div className="text-xs text-slate-400">
                      <span dir="ltr">{msg.phone}</span> · {msg.email}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(msg.id)}
                    aria-label={`Delete message from ${msg.name}`}
                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-xs font-semibold text-[#E5A93C]">{msg.subject}</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
