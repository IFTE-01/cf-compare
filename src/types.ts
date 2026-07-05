export interface Problem {
  contestId?: number;
  index: string;
  name: string;
  type: string;
  points?: number;
  rating?: number;
  tags: string[];
}

export interface Member {
  handle: string;
}

export interface Author {
  contestId?: number;
  members: Member[];
  participantType: string;
  ghost: boolean;
  startTimeSeconds?: number;
}

export interface Submission {
  id: number;
  contestId?: number;
  creationTimeSeconds: number;
  relativeTimeSeconds: number;
  problem: Problem;
  author: Author;
  programmingLanguage: string;
  verdict?: string;
  passedTestCount: number;
  timeConsumedMillis: number;
  memoryConsumedBytes: number;
}

export interface UserInfo {
  handle: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  country?: string;
  city?: string;
  organization?: string;
  contribution: number;
  rank?: string;
  rating?: number;
  maxRank?: string;
  maxRating?: number;
  lastOnlineTimeSeconds: number;
  registrationTimeSeconds: number;
  friendOfCount: number;
  avatar: string;
  titlePhoto: string;
}

export interface ApiResponse<T> {
  status: "OK" | "FAILED";
  result?: T;
  comment?: string;
}

export interface ProblemComparison {
  key: string; // "contestId-index" or "index" if no contestId
  problem: Problem;
  solvedByA: boolean;
  solvedByB: boolean;
}

export interface ComparisonSummary {
  handleA: string;
  handleB: string;
  userAInfo?: UserInfo;
  userBInfo?: UserInfo;
  solvedOnlyA: ProblemComparison[];
  solvedOnlyB: ProblemComparison[];
  solvedByBoth: ProblemComparison[];
}
