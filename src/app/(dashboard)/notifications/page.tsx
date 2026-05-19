"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bell,
  Loader2,
  Info,
  AlertTriangle,
  Zap,
  CreditCard,
  CheckCircle,
  CheckCheck,
  Inbox,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";
import type { NotificationType } from "@/lib/types";

const TYPE_ICONS: Record<string, React.ElementType> = {
  INFO: Info,
  WARNING: AlertTriangle,
  ACTION: Zap,
  PAYMENT: CreditCard,
  APPROVAL: CheckCircle,
  SNAG: AlertTriangle,
};

const TYPE_COLORS: Record<string, string> = {
  INFO: "text-blue-500 bg-blue-50",
  WARNING: "text-amber-500 bg-amber-50",
  ACTION: "text-purple-500 bg-purple-50",
  PAYMENT: "text-emerald-500 bg-emerald-50",
  APPROVAL: "text-cyan-500 bg-cyan-50",
  SNAG: "text-red-500 bg-red-50",
};

function groupByDate(notifications: NotificationType[]) {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: { label: string; items: NotificationType[] }[] = [
    { label: "Today", items: [] },
    { label: "Yesterday", items: [] },
    { label: "Earlier", items: [] },
  ];

  for (const n of notifications) {
    const d = new Date(n.createdAt);
    if (d.toDateString() === today.toDateString()) {
      groups[0].items.push(n);
    } else if (d.toDateString() === yesterday.toDateString()) {
      groups[1].items.push(n);
    } else {
      groups[2].items.push(n);
    }
  }

  return groups.filter((g) => g.items.length > 0);
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [loading, setLoading] = useState(true);
  const [markingAll, setMarkingAll] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/notifications");
        if (res.ok && !cancelled) setNotifications(await res.json());
      } catch {
        // silently handle
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const markAsRead = async (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
    try {
      await fetch("/api/notifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    } catch {
      // silently handle
    }
  };

  const markAllRead = async () => {
    setMarkingAll(true);
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    try {
      await fetch("/api/notifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAllRead: true }),
      });
    } catch {
      // silently handle
    } finally {
      setMarkingAll(false);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const groups = groupByDate(notifications);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f3f63]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 mt-1">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
              : "You're all caught up"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            disabled={markingAll}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {markingAll ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CheckCheck className="h-4 w-4" />
            )}
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-xl border border-gray-100 bg-white p-12 text-center">
          <Inbox className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No notifications
          </h3>
          <p className="text-sm text-gray-500">
            You&apos;ll see updates about your projects here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map((group) => (
            <div key={group.label}>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {group.label}
              </h2>
              <div className="rounded-xl border border-gray-100 bg-white divide-y divide-gray-100 overflow-hidden">
                {group.items.map((notification) => {
                  const Icon = TYPE_ICONS[notification.type] ?? Bell;
                  const iconColor =
                    TYPE_COLORS[notification.type] ?? "text-gray-500 bg-gray-50";

                  const content = (
                    <div
                      className={cn(
                        "flex items-start gap-4 p-4 transition-colors",
                        !notification.isRead
                          ? "bg-blue-50/30 border-l-2 border-l-blue-500"
                          : "border-l-2 border-l-transparent hover:bg-gray-50"
                      )}
                    >
                      <div
                        className={cn(
                          "h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0",
                          iconColor
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p
                              className={cn(
                                "text-sm",
                                !notification.isRead
                                  ? "font-semibold text-gray-900"
                                  : "font-medium text-gray-700"
                              )}
                            >
                              {notification.title}
                            </p>
                            <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-gray-400 whitespace-nowrap">
                              {formatRelativeTime(notification.createdAt)}
                            </span>
                            {!notification.isRead && (
                              <span className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );

                  if (notification.actionUrl) {
                    return (
                      <Link
                        key={notification.id}
                        href={notification.actionUrl}
                        onClick={() => {
                          if (!notification.isRead) markAsRead(notification.id);
                        }}
                        className="block"
                      >
                        {content}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={notification.id}
                      onClick={() => {
                        if (!notification.isRead) markAsRead(notification.id);
                      }}
                      className="w-full text-left"
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
