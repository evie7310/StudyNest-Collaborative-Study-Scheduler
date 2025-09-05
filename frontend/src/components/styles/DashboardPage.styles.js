import styled from "styled-components";

// -------------------- Layout --------------------
export const Container = styled.div`
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #222;
  max-width: 900px;
  margin: 0 auto;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

export const Greeting = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #111827;
`;

// -------------------- Buttons --------------------
export const Button = styled.button`
  padding: 8px 16px;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 2px 6px rgb(79 70 229 / 0.3);
  transition: background-color 0.3s ease;

  &:hover:not(:disabled) {
    background-color: #3730a3;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ButtonSecondary = styled(Button)`
  background-color: #ef4444;

  &:hover:not(:disabled) {
    background-color: #b91c1c;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

// -------------------- Progress --------------------
export const ProgressContainer = styled.div`
  margin-top: 1.5rem;
  background-color: #f3f4f6;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: inset 0 1px 3px rgb(0 0 0 / 0.1);
`;

export const ProgressBarWrapper = styled.div`
  background: #e0e7ff;
  border-radius: 10px;
  overflow: hidden;
  height: 20px;
`;

export const ProgressBar = styled.div`
  height: 100%;
  width: ${(props) => props.width || "0%"};
  transition: width 0.5s ease-in-out;
  background-color: ${(props) => {
    const val = parseInt(props.width);
    if (val < 50) return "#ef4444";        // red for 0–49%
    if (val < 80) return "#fbbf24";        // yellow for 50–79%
    return "#4f46e5";                      // purple for 80–100%
  }};
`;

export const ProgressSection = styled.section`
  margin-top: 1.5rem;
`;

export const ProgressText = styled.p`
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: #4b5563;
`;

// -------------------- Filters --------------------
export const FiltersContainer = styled.div`
  margin: 1.5rem 0;
  display: flex;
  flex-wrap: nowrap;
  gap: 12px;
  background-color: #f9fafb;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.1);
`;

export const FilterInput = styled.input`
  flex: 0 0 auto;
  width: 180px;
  padding: 6px 4px;
  border: none;
  border-bottom: 2px solid #d1d5db;
  font-size: 0.85rem;
  outline: none;
  background: transparent;
  color: #222;
  margin-bottom: 8px;
  transition: border-color 0.3s ease;

  &:focus {
    border-bottom-color: #4f46e5;
  }
`;

export const FilterSelect = styled.select`
  flex: 0 0 auto;
  width: 180px;
  padding: 6px 4px;
  border: none;
  border-bottom: 2px solid #d1d5db;
  font-size: 0.85rem;
  outline: none;
  background: transparent;
  color: #222;
  margin-bottom: 8px;
  appearance: none;
  transition: border-color 0.3s ease;

  &:focus {
    border-bottom-color: #4f46e5;
  }
`;

export const LabelWrapper = styled.label`
  display: flex;
  flex-direction: column;
  font-size: 0.9rem;
  color: #374151;
  margin-right: 24px;
  margin-bottom: 12px;
`;

// -------------------- Drag Actions --------------------
export const DragSaveCancel = styled.div`
  margin-top: 1rem;
  display: flex;
  gap: 10px;
`;

export const CancelButton = styled(ButtonSecondary)`
  flex: 1;
`;

// -------------------- ProfileCard --------------------
export const ProfileCard = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.1);
  margin-bottom: 24px;
  min-height: 400px;  // adjust as needed
  flex-direction: column; // ensures content stacks nicely
`;

export const ProfilePicture = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
`;
export const NameRole = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const Role = styled.div`
  font-size: 1rem;
  font-weight: 500;
  color: #4b5563;
  margin-bottom: 8px;
`;

export const BioText = styled.p`
  font-size: 1.1rem;      // bigger
  font-weight: 600;       // bolder
  color: #4b5563;
  margin-bottom: 8px;
`;

export const BadgeGroup = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
  flex-wrap: wrap;
`;

export const Badge = styled.span`
  background-color: #e0e7ff;
  color: #3730a3;
  font-size: 0.75rem;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 8px;
`;

export const EditButton = styled(Button)`
  background-color: #fbbf24;
  color: #111827;
  align-self: flex-start;

  &:hover:not(:disabled) {
    background-color: #f59e0b;
  }
`;



//----------Upcoming Events-------------
export const UpcomingContainer = styled.div`
  padding: 12px;
  background: #f3f4f6;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.1);
  max-height: 200px;   // 🔥 smaller height
  overflow-y: auto;    // adds scrollbar if needed
`;

export const UpcomingTitle = styled.h3`
  margin-bottom: 12px;
  font-size: 18px;
  font-weight: bold;
  color: #111827;
`;

export const SessionItem = styled.div`
 display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;  // smaller padding
  margin-bottom: 6px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.05);
`;

export const SessionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SessionTitle = styled.span`
  font-weight: 500;
  font-size: 0.9rem
  color: #111827;
`;

export const SessionTime = styled.span`
  font-size: 0.75rem;
  color: #6b7280;
`;



// -------------------- Upcoming Buttons --------------------
export const CompleteButton = styled(Button)`
  background-color: #10b981;   /* emerald green */
  &:hover:not(:disabled) {
    background-color: #059669;
  }
`;

export const DeleteButton = styled(Button)`
  background-color: #ef4444;   /* red */
  &:hover:not(:disabled) {
    background-color: #b91c1c;
  }
`;

export const AcceptButton = styled(Button)`
  background-color: #22c55e;   /* brighter green */
  &:hover:not(:disabled) {
    background-color: #16a34a;
  }
`;

export const DeclineButton = styled(Button)`
  background-color: #6b7280;   /* neutral gray */
  &:hover:not(:disabled) {
    background-color: #4b5563;
  }
`;

export const EditButtonUpcoming = styled(Button)`
  background-color: #3b82f6;   /* blue */
  &:hover:not(:disabled) {
    background-color: #2563eb;
  }
`;

export const SessionActions = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
`;

// export const ButtonSmall = styled(Button)`
//   padding: 4px 8px;
//   font-size: 0.75rem;
// `;
// -------------------- Matches --------------------
export const MatchesContainer = styled.div`
  margin: 1rem 0 0.5rem 0;
  padding: 12px;
  background: #eef2ff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.1);
`;

export const MatchCard = styled.div`
  background: #fff;
  padding: 8px;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.08);
`;

export const MatchName = styled.div`
  font-weight: 500;
  color: #111827;
  font-size: 0.9rem;
  margin-bottom: 2px;
`;

export const MatchSubjects = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

// -------------------- Layout for Dashboard --------------------
export const MainContent = styled.div`
   display: flex;
  flex-direction: column; // top row + upcoming sessions
  gap: 16px;
  margin-top: 1.5rem;
`;

export const TopRow = styled.div`
  display: flex;
  gap: 16px;
`;

export const Sidebar = styled.div`
   flex: 0 0 320px; // slightly bigger profile
`;

export const MatchColumn = styled.div`
  flex: 1; // takes remaining width
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const MatchesRow = styled.div`
  display: flex;
  gap: 16px;

  & > div {
    flex: 1; // Student and Group match lists equal width
  }
`;
export const UpcomingRow = styled.div`
  width: 100%; // full width under top row
`;

