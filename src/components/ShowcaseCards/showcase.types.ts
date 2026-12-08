export interface ApplicationCardData {
  name: string;
  description: string;
  artwork: string;
  thumbnail: string;
}

export interface WorkflowData { total: number; completed: number; inProgress: number; pending: number }
export interface ProfileData { name: string; role: string; division: string; avatar: string }

export interface AnnouncementData { title: string; description: string }
export interface ScheduleEvent { id: string; time: string; title: string }
export interface ScheduleDate { month: string; day: string; weekday: string }
