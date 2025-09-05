// components/MatchCardList.jsx
import React from "react";
import {
  MatchesContainer,
  MatchCard,
  MatchName,
  MatchSubjects,
  SessionTime,
  UpcomingTitle,
} from "./styles/DashboardPage.styles"; // adjust the import path

export default function MatchCardList({ title, matches, type }) {
  return (
    <MatchesContainer>
      <UpcomingTitle>{title}</UpcomingTitle>
      {matches.length ? (
        matches.map((item) => (
          <MatchCard key={item._id}>
            <MatchName>
              {type === "student" ? item.name : item.title}
            </MatchName>

            {type === "student" ? (
              <MatchSubjects>
                {/* Display shared subjects and times */}
                {item.sharedSubjects.length
                  ? `Subjects: ${item.sharedSubjects.join(", ")}`
                  : "No subjects in common"}
                <br />
                {item.sharedTimes.length
                  ? `Available: ${item.sharedTimes.join(", ")}`
                  : "No shared study times"}
              </MatchSubjects>
            ) : (
              <MatchSubjects>
                {item.subject}
              </MatchSubjects>
            )}

            {type === "group" && (
              <SessionTime>
                {item.start &&
                  new Date(item.start).toLocaleString([], {
                    weekday: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
              </SessionTime>
            )}
          </MatchCard>
        ))
      ) : (
        <p>
          {type === "student"
            ? "No student matches yet"
            : "No group session matches yet"}
        </p>
      )}
    </MatchesContainer>
  );
}
