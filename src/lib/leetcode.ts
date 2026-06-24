import { useQuery, keepPreviousData } from "@tanstack/react-query";

const LEETCODE_USER_QUERY = `
  query getUserProfile($username: String!, $year: Int) {
    matchedUser(username: $username) {
      username
      problemsSolvedBeatsStats {
        difficulty
        percentage
      }
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      profile {
        userAvatar
        realName
        aboutMe
        ranking
        reputation
        starRating
      }
      badges {
        id
        displayName
        icon
      }
      tagProblemCounts {
        advanced {
          tagName
          problemsSolved
        }
        intermediate {
          tagName
          problemsSolved
        }
        fundamental {
          tagName
          problemsSolved
        }
      }
      userCalendar(year: $year) {
        activeYears
        submissionCalendar
      }
    }
    recentAcSubmissionList(username: $username, limit: 30) {
      id
      title
      titleSlug
      timestamp
    }
    allQuestionsCount {
      difficulty
      count
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      topPercentage
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
      contest {
        title
        startTime
      }
    }
  }
`;

export const useLeetCodeData = (username: string, year?: number) => {
  return useQuery({
    queryKey: ["leetcode", username, year],
    queryFn: async () => {
      const response = await fetch("/api/leetcode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: LEETCODE_USER_QUERY,
          variables: { username, year },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch LeetCode data");
      }

      const { data, errors } = await response.json();

      if (!data || !data.matchedUser) {
        if (errors && errors.length > 0) {
          throw new Error(errors[0].message);
        }
        throw new Error("User not found");
      }

      // If there are errors (e.g. private submissions) but we have the user data, we still return the data
      return data;
    },
    enabled: !!username,
    retry: 1,
    placeholderData: keepPreviousData,
  });
};
