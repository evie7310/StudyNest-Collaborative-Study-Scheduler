import React from "react";
import {
  ProfileCard as Card,
  ProfilePicture,
  NameRole,
  Role,
  BadgeGroup,
  Badge,
  BioText,
  ProgressContainer,
  ProgressBarWrapper,
  ProgressBar,
  ProgressText,
  EditButton,
} from "./styles/DashboardPage.styles"; // adjust path if needed

export default function ProfileCard({
  userProfile,
  userRole,
  progressPercent,
  onEdit,
}) {
  return (
    <Card>
      <ProfilePicture src={userProfile?.picture || "/default-profile.png"} alt="Profile" />
      <NameRole>
        <Role>{userRole}</Role>
        <BioText>{userProfile?.bio || "Write something about yourself..."}</BioText>
        
        <BadgeGroup>
          {(userProfile?.subjects || ["Math", "History", "Biology", "Computer"]).map((subj) => (
            <Badge key={subj}>{subj}</Badge>
          ))}
        </BadgeGroup>

        <BadgeGroup>
          {(userProfile?.studyTimes || ["Morning", "Afternoon", "Evening"]).map((time) => (
            <Badge key={time}>{time}</Badge>
          ))}
        </BadgeGroup>
        <div>
      <h4>Goals</h4>
      <p>{userProfile?.goals || "No goals set yet"}</p>
        </div>

        <ProgressContainer>
          <ProgressText>Session Completion: {progressPercent}%</ProgressText>
          <ProgressBarWrapper>
            <ProgressBar width={`${progressPercent}%`} />
          </ProgressBarWrapper>
        </ProgressContainer>

        <EditButton onClick={onEdit}>✏️ Edit Profile</EditButton>
      </NameRole>
    </Card>
  );
}
