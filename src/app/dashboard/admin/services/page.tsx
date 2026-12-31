"use client";

import {
  CheckCircle2,
  Clock,
  Filter,
  Loader2,
  Wrench,
  XCircle,
} from "lucide-react";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { getValidToken } from "@/lib/jwt-token";

const baseUrl =
  process.env.NEXT_PUBLIC_SERVER_BASE_URL || "http://localhost:5000";

type ApprovalStatus = "pending" | "approved" | "rejected";

type ServiceItem = {
  _id: string;
  title: string;
  category: string;
  image?: string;
  basePrice: number;
  serviceMode: string;
  serviceArea?: string;
  technicianName?: string;
  technicianEmail?: string;
  approvalStatus: ApprovalStatus;
  isAvailable?: boolean;
  createdAt?: string;
};

function getApprovalBadge(status: string) {
  switch (status) {
    case "approved":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    case "rejected":
      return "bg-rose-500/15 text-rose-400 border-rose-500/30";
    default:
      return "bg-amber-500/15 text-amber-400 border-amber-500/30";
  }
}

function getStatusPriority(status: string): number {
  const s = (status || "pending").toLowerCase();
  if (s === "pending") return 0;
  if (s === "approved") return 1;
  return 2;
}

export default function AdminServicesPage() {
  const { data: session, isPending } = useSession();
  const adminEmail = session?.user?.email ?? "";
  const adminName = session?.user?.name ?? "";

  const [allServices, setAllServices] = useState<ServiceItem[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const getAuthHeaders = useCallback(async (): Promise<HeadersInit> => {
    const token = await getValidToken(adminEmail, adminName);
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, [adminEmail, adminName]);

  const fetchServices = useCallback(async () => {
    if (isPending) return;
    if (!adminEmail) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`${baseUrl}/admin/services?status=all`, {
        cache: "no-store",
        headers,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to fetch services");
      }

      const data = await res.json();
      const list: ServiceItem[] = Array.isArray(data)
        ? data
        : data.services || [];

      const sorted = [...list].sort(
        (a, b) =>
          getStatusPriority(a.approvalStatus) -
          getStatusPriority(b.approvalStatus),
      );
      setAllServices(sorted);
    } catch (error) {
      console.error("Admin services error:", error);
      toast.error(
        error instanceof Error ? error.message : "Could not load services",
      );
    } finally {
      setLoading(false);
    }
  }, [adminEmail, getAuthHeaders, isPending]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const handleApprovalChange = async (
    id: string,
    newStatus: "approved" | "rejected",
  ) => {
    setUpdatingId(id);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`${baseUrl}/admin/services/${id}/approval`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ approvalStatus: newStatus }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to update status");
      }

      setAllServices((prev) => {
        const updated = prev.map((item) =>
          item._id === id ? { ...item, approvalStatus: newStatus } : item,
        );
        return [...updated].sort(
          (a, b) =>
            getStatusPriority(a.approvalStatus) -
            getStatusPriority(b.approvalStatus),
        );
      });

      toast.success(
        newStatus === "approved"
          ? "Service approved and now live!"
          : "Service has been rejected",
      );
    } catch (error) {
      console.error("Approval update error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update approval status",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = useMemo(
    () => allServices.filter((s) => s.approvalStatus === "pending").length,
    [allServices],
  );

  const visibleServices = useMemo(() => {
    if (filterStatus === "all") return allServices;
    return allServices.filter((s) => s.approvalStatus === filterStatus);
  }, [allServices, filterStatus]);

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Service Approval
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Review technician services and approve or reject listings before
            they go public.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Filter className="w-4 h-4 text-teal-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#131b2e] border border-slate-700 text-slate-200 text-sm rounded-xl px-3.5 py-2 focus:outline-none focus:border-teal-500 cursor-pointer"
          >
            <option value="all">All Services ({allServices.length})</option>
            <option value="pending">Pending ({pendingCount})</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Content */}
      {loading || isPending ? (
        <div className="min-h-[45vh] flex items-center justify-center gap-2.5 text-slate-300">
          <Loader2 className="w-5 h-5 animate-spin text-teal-400" />
          <span className="text-sm">Loading services...</span>
        </div>
      ) : visibleServices.length === 0 ? (
        <div className="bg-[#131b2e] border border-slate-800/80 rounded-2xl p-12 text-center space-y-2">
          <Wrench className="w-8 h-8 text-slate-500 mx-auto" />
          <p className="text-base font-semibold text-white">
            No services found
          </p>
          <p className="text-xs text-slate-400">
            No technician services match the selected filter.
          </p>
        </div>
      ) : (
        <div className="bg-[#131b2e] border border-slate-800/80 rounded-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-5">Service</th>
                <th className="py-3.5 px-4">Technician</th>
                <th className="py-3.5 px-4">Mode & Price</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm">
              {visibleServices.map((service) => {
                const isUpdating = updatingId === service._id;
                return (
                  <tr
                    key={service._id}
                    className="hover:bg-[#0d1322]/60 transition"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={
                            service.image ||
                            "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300"
                          }
                          alt={service.title}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-800 shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-white">
                            {service.title}
                          </p>
                          <p className="text-xs text-teal-400 mt-0.5">
                            {service.category}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <p className="text-slate-200 font-medium">
                        {service.technicianName || "Technician"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {service.technicianEmail}
                      </p>
                    </td>

                    <td className="py-4 px-4">
                      <p className="font-semibold text-white">
                        ${service.basePrice}
                      </p>
                      <p className="text-xs text-slate-400">
                        {service.serviceMode}
                      </p>
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border capitalize ${getApprovalBadge(
                          service.approvalStatus,
                        )}`}
                      >
                        {service.approvalStatus === "pending" && (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        {service.approvalStatus}
                      </span>
                    </td>

                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={
                            isUpdating || service.approvalStatus === "approved"
                          }
                          onClick={() =>
                            handleApprovalChange(service._id, "approved")
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve
                        </button>

                        <button
                          type="button"
                          disabled={
                            isUpdating || service.approvalStatus === "rejected"
                          }
                          onClick={() =>
                            handleApprovalChange(service._id, "rejected")
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600/90 hover:bg-rose-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
