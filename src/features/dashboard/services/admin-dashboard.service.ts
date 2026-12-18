import { supabase } from "@/lib/supabase";

export type DashboardService = {
  id: string;
  name: string;
  slug: string;
  teamLead: {
    id: string;
    name: string;
    createdAt: string;
  } | null;
  submission: {
    id: string;
    createdAt: string;
  } | null;
  isSubmitted: boolean;
};

export type AdminDashboardData = {
  success: boolean;
  stats: {
    totalServices: number;
    totalTeamLeads: number;
    submittedServices: number;
    pendingServices: number;
  };
  services: DashboardService[];
};

export const adminDashboardService = {
  async getDashboardData(): Promise<AdminDashboardData> {
    const { data, error } = await supabase.functions.invoke("admin-dashboard", {
      method: "GET",
    });

    if (error) {
      console.error("Failed to load admin dashboard:", error);
      throw error;
    }

    return data as AdminDashboardData;
  },
  async testSubmissionsAccess(): Promise<void> {
    const { data, error } = await supabase.functions.invoke(
      "admin-submissions",
      {
        method: "GET",
      },
    );

    if (error) {
      console.error("Admin submissions access failed:", error);
      throw error;
    }

    console.log("Admin submissions access:", data);
  },
};
