import { Submission, UserInfo, ApiResponse, Problem, ProblemComparison } from "../types";

export function cleanHandle(handle: string): string {
  return handle.trim();
}

export function getProblemKey(problem: Problem): string {
  return `${problem.contestId || "gym"}-${problem.index}`;
}

export async function fetchUsersInfo(handles: string[]): Promise<UserInfo[]> {
  const cleanHandles = handles.map(cleanHandle).filter(Boolean);
  if (cleanHandles.length === 0) return [];
  
  const url = `https://codeforces.com/api/user.info?handles=${cleanHandles.join(";")}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data: ApiResponse<UserInfo[]> = await response.json();
  if (data.status === "FAILED") {
    throw new Error(data.comment || "Failed to fetch user info");
  }
  
  return data.result || [];
}

export async function fetchUserSubmissions(handle: string): Promise<Submission[]> {
  const cleaned = cleanHandle(handle);
  const url = `https://codeforces.com/api/user.status?handle=${cleaned}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data: ApiResponse<Submission[]> = await response.json();
  if (data.status === "FAILED") {
    throw new Error(data.comment || `Failed to fetch submissions for ${handle}`);
  }
  
  return data.result || [];
}

export interface ComparisonData {
  userAInfo?: UserInfo;
  userBInfo?: UserInfo;
  solvedOnlyA: ProblemComparison[];
  solvedOnlyB: ProblemComparison[];
  solvedByBoth: ProblemComparison[];
  allCompared: ProblemComparison[];
}

export async function compareUsers(handleA: string, handleB: string): Promise<ComparisonData> {
  const cleanA = cleanHandle(handleA);
  const cleanB = cleanHandle(handleB);
  
  if (!cleanA || !cleanB) {
    throw new Error("Both handles must be provided");
  }
  
  if (cleanA.toLowerCase() === cleanB.toLowerCase()) {
    throw new Error("Please enter two different handles");
  }

  // Fetch user info and submissions in parallel
  const [userInfoResult, submissionsA, submissionsB] = await Promise.all([
    fetchUsersInfo([cleanA, cleanB]).catch(() => [] as UserInfo[]),
    fetchUserSubmissions(cleanA),
    fetchUserSubmissions(cleanB),
  ]);

  // Find info objects corresponding to handles
  const userAInfo = userInfoResult.find(
    (u) => u.handle.toLowerCase() === cleanA.toLowerCase()
  );
  const userBInfo = userInfoResult.find(
    (u) => u.handle.toLowerCase() === cleanB.toLowerCase()
  );

  // Identify successfully solved problems
  const solvedA = new Map<string, Problem>();
  for (const sub of submissionsA) {
    if (sub.verdict === "OK") {
      const key = getProblemKey(sub.problem);
      solvedA.set(key, sub.problem);
    }
  }

  const solvedB = new Map<string, Problem>();
  for (const sub of submissionsB) {
    if (sub.verdict === "OK") {
      const key = getProblemKey(sub.problem);
      solvedB.set(key, sub.problem);
    }
  }

  // Combine unique problems solved by AT LEAST one user
  const uniqueKeys = new Set([...solvedA.keys(), ...solvedB.keys()]);
  
  const solvedOnlyA: ProblemComparison[] = [];
  const solvedOnlyB: ProblemComparison[] = [];
  const solvedByBoth: ProblemComparison[] = [];
  const allCompared: ProblemComparison[] = [];

  for (const key of uniqueKeys) {
    const hasA = solvedA.has(key);
    const hasB = solvedB.has(key);
    const problem = (solvedA.get(key) || solvedB.get(key))!;
    
    const comp: ProblemComparison = {
      key,
      problem,
      solvedByA: hasA,
      solvedByB: hasB,
    };

    allCompared.push(comp);

    if (hasA && !hasB) {
      solvedOnlyA.push(comp);
    } else if (!hasA && hasB) {
      solvedOnlyB.push(comp);
    } else if (hasA && hasB) {
      solvedByBoth.push(comp);
    }
  }

  // Sort helper to sort problems by rating (descending or ascending) and index
  const problemSort = (a: ProblemComparison, b: ProblemComparison) => {
    const rA = a.problem.rating ?? 0;
    const rB = b.problem.rating ?? 0;
    if (rA !== rB) return rA - rB; // ascending rating
    return a.problem.index.localeCompare(b.problem.index);
  };

  solvedOnlyA.sort(problemSort);
  solvedOnlyB.sort(problemSort);
  solvedByBoth.sort(problemSort);
  allCompared.sort(problemSort);

  return {
    userAInfo,
    userBInfo,
    solvedOnlyA,
    solvedOnlyB,
    solvedByBoth,
    allCompared,
  };
}
