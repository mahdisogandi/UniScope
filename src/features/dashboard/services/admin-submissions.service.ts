import { supabase } from "@/lib/supabase";

export type AdminSubmissionService = {
  id: string;
  name: string;
  slug: string;
  teamLead: {
    id: string;
    name: string;
  } | null;
  submission: {
    id: string;
    createdAt: string;
    versionsCount: number;
  } | null;
  isSubmitted: boolean;
};

export type AdminSubmissionsData = {
  success: boolean;
  stats: {
    totalServices: number;
    totalTeamLeads: number;
    submittedServices: number;
    pendingServices: number;
    totalVersions: number;
  };
  services: AdminSubmissionService[];
};

export type SubmissionDetails = {
  success: boolean;
  service: {
    id: string;
    name: string;
    slug: string;
  };
  teamLead: {
    id: string;
    name: string;
  } | null;
  submission: {
    id: string;
    createdAt: string;
    data: Record<string, unknown>;
  } | null;
};

export type SubmissionVersion = {
  id: string;
  version_number: number;
  created_at: string;
};

export type SubmissionHistory = {
  success: boolean;
  service: {
    id: string;
    name: string;
    slug: string;
  };
  teamLead: {
    id: string;
    name: string;
  } | null;
  submissionId: string | null;
  history: SubmissionVersion[];
};

export type SubmissionVersionDetails = {
  success: boolean;
  service: {
    id: string;
    name: string;
    slug: string;
  };
  teamLead: {
    id: string;
    name: string;
  };
  version: {
    id: string;
    versionNumber: number;
    createdAt: string;
    data: Record<string, unknown>;
  };
};

export const adminSubmissionsService = {
  async getAll(): Promise<AdminSubmissionsData> {
    const { data, error } = await supabase.functions.invoke(
      "admin-submissions",
      { method: "GET" },
    );

    if (error) {
      console.error("Failed to load submissions:", error);
      throw error;
    }

    return data as AdminSubmissionsData;
  },

  async getDetails(serviceId: string): Promise<SubmissionDetails> {
    const { data, error } = await supabase.functions.invoke(
      `admin-submissions?serviceId=${encodeURIComponent(serviceId)}`,
      {
        method: "GET",
      },
    );

    if (error) {
      console.error("Failed to load submission details:", error);
      throw error;
    }

    return data as SubmissionDetails;
  },

  async getHistory(serviceId: string): Promise<SubmissionHistory> {
    const params = new URLSearchParams({
      serviceId,
      history: "true",
    });

    const { data, error } = await supabase.functions.invoke(
      `admin-submissions?${params.toString()}`,
      {
        method: "GET",
      },
    );

    if (error) {
      console.error("Failed to load submission history:", error);
      throw error;
    }

    return data as SubmissionHistory;
  },

  async getVersion(
    serviceId: string,
    version: number,
  ): Promise<SubmissionVersionDetails> {
    const params = new URLSearchParams({
      serviceId,
      history: "true",
      version: String(version),
    });

    const { data, error } = await supabase.functions.invoke(
      `admin-submissions?${params.toString()}`,
      {
        method: "GET",
      },
    );

    if (error) {
      console.error("Failed to load submission version:", error);
      throw error;
    }

    return data as SubmissionVersionDetails;
  },
};
