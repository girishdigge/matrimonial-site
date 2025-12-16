// Common types for the application
export interface ActionResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface MatchFilters {
  minAge?: number;
  maxAge?: number;
  minHeight?: number;
  maxHeight?: number;
  religions?: string[];
}

export interface ConnectionData {
  sent: ConnectionRequestWithUser[];
  received: ConnectionRequestWithUser[];
  accepted: ConnectionRequestWithUser[];
}

export interface ConnectionRequestWithUser {
  id: string;
  senderId: string;
  receiverId: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  message?: string;
  createdAt: Date;
  updatedAt: Date;
  sender: {
    id: string;
    name: string;
    profilePic?: string;
    age?: number;
    religion?: string;
  };
  receiver: {
    id: string;
    name: string;
    profilePic?: string;
    age?: number;
    religion?: string;
  };
}
