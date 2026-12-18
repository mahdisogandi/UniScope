export type TeamLeadSession = {
  id: string;
  serviceId: string;
  serviceName: string;
};

export type LoginCredentials = {
  accessCode: string;
};

export type AuthResult =
  | {
      success: true;
      session: TeamLeadSession;
    }
  | {
      success: false;
      message: string;
    };
