import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { Calendar, momentLocalizer } from "react-big-calendar";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { Tooltip } from "react-tooltip";

import SessionModal from "../components/SessionModal";
import GroupSessionModal from "../components/GroupSessionModal";
import ActionModal from "../components/ActionModal";
import ProfileEditModal from "../components/ProfileEditModal";
import NotificationsBell from "../components/NotificationsBell";
import MatchCardList from "../components/MatchCardList"; 
import ProfileCard from "../components/ProfileCard";


import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "react-tooltip/dist/react-tooltip.css";

import {
  Container,
  Header,
  ButtonGroup,
  Button,
  ButtonSecondary,
  FiltersContainer,
  FilterInput,
  FilterSelect,
  LabelWrapper,
  Greeting,
  UpcomingContainer,
  UpcomingTitle,
  SessionItem,
  SessionInfo,
  SessionActions,
  CompleteButton,
  DeleteButton,
  AcceptButton,
  DeclineButton,
  EditButtonUpcoming,
  SessionTitle,
  SessionTime,
  DragSaveCancel,
  CancelButton,
  MainContent,
  TopRow,
  MatchesRow,
  MatchColumn,
  Sidebar,
  UpcomingRow,
  

} from "../components/styles/DashboardPage.styles";

const localizer = momentLocalizer(moment);
const DragAndDropCalendar = withDragAndDrop(Calendar);

const subjectColors = {
  Math: "#f97316",
  Computer: "#10b981",
  History: "#3b82f6",
  English: "#8b5cf6",
  Default: "#d4164cff",
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName") || "Student";
  const userRole = localStorage.getItem("userRole") || "Student";
  const userId = localStorage.getItem("userId");



  const [view, setView] = useState("week");
  const [date, setDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [draggedEvent, setDraggedEvent] = useState(null);
  const [tempStart, setTempStart] = useState(null);
  const [tempEnd, setTempEnd] = useState(null);
  const [profileEditOpen, setProfileEditOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [studentMatches, setStudentMatches] = useState([]);
  const [groupMatches, setGroupMatches] = useState([]);
  const [editingSession, setEditingSession] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // Filters
  const [filterSubject, setFilterSubject] = useState("");
  const [searchTitle, setSearchTitle] = useState("");
  const [filterStartDate, setFilterStartDate] = useState("");
  const [filterEndDate, setFilterEndDate] = useState("");

  // Fetch sessions
  const { data: sessions = [], refetch: refetchSessions } = useQuery({
    queryKey: ["sessions"],
    queryFn: async () => {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/sessions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    },
    enabled: !!token,
    onError: () => alert("Failed to fetch sessions."),
  });

  const { data: groupSessions = [], refetch: refetchGroupSessions } = useQuery({
    queryKey: ["groupSessions", userId],
    queryFn: async () => {
      if (!userId) return [];
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/group-sessions/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    },
    enabled: !!token && !!userId,
    onError: () => alert("Failed to fetch group sessions."),
  });


  // const personalSessions = (sessions || []).filter((s) => !s.participants);
  // const groupSessionsList = (groupSessions || []);


  const totalSessions = sessions.length;
  const completedSessions = sessions.filter((s) => s.completed).length;
  const progressPercent = totalSessions ? Math.round((completedSessions / totalSessions) * 100) : 0;

  const filteredSessions = sessions
    .filter((s) => !s.completed)
    .filter((s) => {
      const matchesSubject = filterSubject ? s.subject === filterSubject : true;
      const matchesTitle = s.title.toLowerCase().includes(searchTitle.toLowerCase());
      const matchesStartDate = filterStartDate ? new Date(s.start) >= new Date(filterStartDate) : true;
      const matchesEndDate = filterEndDate ? new Date(s.end) <= new Date(filterEndDate) : true;
      return matchesSubject && matchesTitle && matchesStartDate && matchesEndDate;
    });

  const events = filteredSessions.map((s) => ({
    ...s,
    start: new Date(s.start),
    end: new Date(s.end),
    title: `${s.title} (${s.subject})`,
    style: { backgroundColor: subjectColors[s.subject] || subjectColors.Default, color: "#fff", borderRadius: "5px" },
  }));


const groupEvents = groupSessions.map((s, index) => {
  const participant = s.participants?.find(
    (p) => p.userId === userId || p.userId?._id === userId
  );
  const rsvpStatus = participant?.status || "pending";

  let start = new Date(s.start);
  let end = s.end ? new Date(s.end) : null;

  // If end is missing or same as start, default to 1 hour
  if (!end || start.getTime() === end.getTime()) {
    end = new Date(start.getTime() + 60 * 60 * 1000); // 1 hour later
  }

  // Truncate multi-day events to same day (optional)
  if (start.toDateString() !== end.toDateString()) {
    end = new Date(start.getTime() + 60 * 60 * 1000);
  }

  // Offset overlapping events slightly by 1 minute per index
  start = new Date(start.getTime() + index * 60 * 1000);
  end = new Date(end.getTime() + index * 60 * 1000);

  console.log(
    "Group Event Debug:",
    s.title,
    "start:",
    start,
    "end:",
    end,
    "RSVP:",
    rsvpStatus
  );

  return {
    ...s,
    start,
    end,
    allDay: false,
    title: `👥 ${s.title} (${s.subject}) [${rsvpStatus}]`,
    rsvpStatus,
    style: {
      backgroundColor: subjectColors[s.subject] || subjectColors.Default,
      color: "#fff",
      borderRadius: "5px",
    },
  };
});


  // Fetch user profile & matches
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfileAndMatches = async () => {
      try {
        const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const user = data.user || data;
        setUserProfile(user);

        // Fetch student matches
        const resMatches = await axios.get(`${process.env.REACT_APP_API_URL}/matches/students`, {
          headers: { Authorization: `Bearer ${token}` },
        });
         setStudentMatches(
        resMatches.data.map((m) => ({
          _id: m.user._id,
          name: m.user.name || m.user.email,
          subjects: m.user.preferences?.subjects || [],
          sharedSubjects: m.sharedSubjects || [],
          sharedTimes: m.sharedTimes || [],
        }))
      );

        // Fetch group session matches
        const resGroupMatches = await axios.get(`${process.env.REACT_APP_API_URL}/matches/group-sessions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setGroupMatches(
        resGroupMatches.data.map((m) => ({
          _id: m.user._id,
          title: m.user.name || "Group Session",
          subject: m.sharedSubjects.join(", "),
          start: m.user.start || new Date(),
          sharedTimes: m.sharedTimes || [],
        }))
      );
      } catch (err) {
        console.error("Error fetching profile or matches:", err);
        if (err.response?.status === 401) navigate("/login");
      }
    };

    fetchProfileAndMatches();
  }, [token, navigate]);

useEffect(() => {
  if (!token) return;

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/notifications`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  };

  fetchNotifications();
}, [token]);


  const goHome = () => navigate("/");
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleEventClick = useCallback((event) => {
    setSelectedEvent(event);
    setActionModalOpen(true);
  }, []);

  const handleEventDrop = ({ event, start, end }) => {
    setDraggedEvent(event);
    setTempStart(start);
    setTempEnd(end);
  };

  const handleSaveDrag = async () => {
    if (!draggedEvent) return;
    try {
      const isGroup = !!draggedEvent.participants;
      const endpoint = isGroup ? "group-sessions" : "sessions";
      await axios.put(
        `${process.env.REACT_APP_API_URL}/${endpoint}/${draggedEvent._id}`,
        { start: tempStart, end: tempEnd },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await refetchSessions();
      await refetchGroupSessions();
      setDraggedEvent(null);
      setTempStart(null);
      setTempEnd(null);
    } catch {
      alert("Failed to save session time.");
    }
  };

  const handleCancelDrag = () => {
    setDraggedEvent(null);
    setTempStart(null);
    setTempEnd(null);
  };
   const handleDelete = async (event) => {
    try {
      const isGroup = !!event.participants;
      const url = isGroup
        ? `${process.env.REACT_APP_API_URL}/group-sessions/${event._id}`
        : `${process.env.REACT_APP_API_URL}/sessions/${event._id}`;
      await axios.delete(url, { headers: { Authorization: `Bearer ${token}` } });
      refetchSessions();
      refetchGroupSessions();
    } catch {
      alert("Failed to delete session.");
    }
  };

  const handleRSVP = async (sessionId, status) => {
    try {
      await axios.patch(
        `${process.env.REACT_APP_API_URL}/group-sessions/rsvp/${sessionId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      refetchGroupSessions();
    } catch {
      alert("Failed to update RSVP.");
    }
  };

  const handleComplete = async (event) => {
    try {
      if (event?.participants) return; // only personal sessions
      await axios.put(
        `${process.env.REACT_APP_API_URL}/sessions/${event._id}/complete`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      refetchSessions();
    } catch {
      alert("Failed to mark session complete.");
    }
  };


  const handleNotificationClick = async (id) => {
  try {
    await axios.put(
      `${process.env.REACT_APP_API_URL}/notifications/${id}/read`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    // Remove the notification from state so it disappears
    setNotifications((prev) => prev.filter((n) => n._id !== id));
  } catch (err) {
    console.error("Failed to mark notification as read", err);
  }
};

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "green";
      case "declined":
        return "red";
      default:
        return "gray";
    }
  };

  const formatSessionTime = (time) =>
    time ? new Date(time).toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" }) : "No time set";



const upcomingSessions = useMemo(() => {
  const now = new Date();

  // Personal sessions (no participants)
  const personal = (sessions || []).map(s => {
    const start = new Date(s.start);
    const end = new Date(s.end);
    const notDone = s.status !== "completed" && s.status !== "cancelled";
    const upcoming = start >= now;

   

    return {
      ...s,
      type: "personal",
      start,
      end,
      participants: [],
      createdBy: s.userId || userId,
      include: upcoming && notDone
    };
  }).filter(s => s.include);

  // Group sessions
  const groups = (groupSessions || []).map(s => {
    const start = new Date(s.start);
    const end = new Date(s.end);

    const creatorId = s.createdBy?._id || s.createdBy;
    const isCreator = creatorId?.toString() === userId;

    // Check if current user is a participant
    const isParticipant = s.participants?.some(p => {
      const pId = typeof p.userId === "string" ? p.userId : p.userId?._id;
      return pId?.toString() === userId;
    });

    const notDone = s.status !== "completed" && s.status !== "cancelled";
    const upcoming = start >= now;

    return {
      ...s,
      type: "group",
      start,
      end,
      participants: s.participants?.map(p => p.userId?.name || p.userId || "Unknown") || [],
      createdBy: creatorId,
      rsvpStatuses: s.participants?.reduce((acc, p) => {
        const id = typeof p.userId === "string" ? p.userId : p.userId?._id;
        if (id) acc[id.toString()] = p.status;
        return acc;
      }, {}),
      include: (isCreator || isParticipant) && upcoming && notDone
    };
  }).filter(s => s.include);

  const allUpcoming = [...personal, ...groups]
    .sort((a, b) => a.start - b.start)
    .slice(0, 5);

  

  return allUpcoming;
}, [sessions, groupSessions, userId]);








  return (
    <Container>
      {/* Header */}
      <Header>
        <Greeting>
          <h2>📚 StudyNest Dashboard</h2>
          <p>
            Hi, <strong>{userName}</strong>! 👋 Ready to get productive?
          </p>
        </Greeting>
        <ButtonGroup>
          <Button onClick={goHome}>🏠 Home</Button>
          <ButtonSecondary onClick={handleLogout}>🚪 Logout</ButtonSecondary>
          <Button onClick={() => setModalOpen(true)}>➕ Add Session</Button>
          <Button onClick={() => setGroupModalOpen(true)}>➕ Add Group Session</Button>
          <NotificationsBell   
          notifications={notifications} 
          onNotificationClick={handleNotificationClick}
           />
        </ButtonGroup>
      </Header>

<MainContent>
     <TopRow>
      <Sidebar>
     <ProfileCard
  userProfile={userProfile}
  userRole={userRole}
  progressPercent={progressPercent}
  onEdit={() => setProfileEditOpen(true)}
  />
  </Sidebar>
 <MatchColumn>
      {/* Matches Section */}
      <MatchesRow>
        <MatchCardList title="🤝 Student Matches" matches={studentMatches} type="student" />
        <MatchCardList title="👥 Group Session Matches" matches={groupMatches} type="group" />  
      </MatchesRow>
      </MatchColumn>
      
      </TopRow>

  <UpcomingRow>
     {/* Upcoming Sessions */}
<UpcomingContainer>
  <UpcomingTitle>⏰ Upcoming Sessions</UpcomingTitle>
    
  {upcomingSessions.length > 0 ? (
    upcomingSessions.map((session) => {
      const isGroup = session.type === "group";
      const userRSVP = isGroup ? session.rsvpStatuses?.[userId] || "pending" : null;

      return (
        <SessionItem key={session._id}>
          <SessionInfo>
            <SessionTitle>
              {isGroup ? "👥 " : ""}
              {session.title}
            </SessionTitle>
            <SessionTime>{formatSessionTime(session.start)}</SessionTime>
          </SessionInfo>

          <SessionActions>
  {!isGroup && (
    <CompleteButton onClick={() => handleComplete(session)}>
      ✔ Complete
    </CompleteButton>
  )}

  <DeleteButton onClick={() => handleDelete(session)}>
    🗑 Delete
  </DeleteButton>

  {isGroup && (
    <>
      <AcceptButton
        disabled={userRSVP === "accepted"}
        onClick={() => handleRSVP(session._id, "accepted")}
      >
        Accept
      </AcceptButton>

      <DeclineButton
        disabled={userRSVP === "declined"}
        onClick={() => handleRSVP(session._id, "declined")}
      >
        Decline
      </DeclineButton>
    </>
  )}

  {isGroup && session.createdBy === userId && (
    <EditButtonUpcoming
      onClick={() => {
        setEditingSession(session);
        setGroupModalOpen(true);
      }}
    >
      ✏️ Edit
    </EditButtonUpcoming>
  )}
</SessionActions>

        </SessionItem>
      );
    })
  ) : (
    <p>No upcoming sessions yet</p>
  )}

</UpcomingContainer>
</UpcomingRow>

     
      </MainContent>

        {/* Filters Section */}
<FiltersContainer>
  <LabelWrapper>
    <span>Subject:</span>
    <FilterSelect value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
      <option value="">All</option>
      <option value="Math">Math</option>
      <option value="Computer">Computer</option>
      <option value="History">History</option>
      <option value="English">English</option>
      <option value="Biology">Biology</option>
    </FilterSelect>
  </LabelWrapper>

  <LabelWrapper>
    <span>Title:</span>
    <FilterInput
      type="text"
      value={searchTitle}
      placeholder="Search title..."
      onChange={(e) => setSearchTitle(e.target.value)}
    />
  </LabelWrapper>

  <LabelWrapper>
    <span>Start Date:</span>
    <FilterInput
      type="date"
      value={filterStartDate}
      onChange={(e) => setFilterStartDate(e.target.value)}
    />
  </LabelWrapper>

  <LabelWrapper>
    <span>End Date:</span>
    <FilterInput
      type="date"
      value={filterEndDate}
      onChange={(e) => setFilterEndDate(e.target.value)}
    />
  </LabelWrapper>
</FiltersContainer>



      {/* Calendar */}
      <DragAndDropCalendar
        localizer={localizer}
        events={[...events, ...groupEvents]}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500, marginTop: "2rem" }}
        onSelectEvent={handleEventClick}
        onEventDrop={handleEventDrop}
        draggableAccessor={() => true}
        view={view}
        date={date}
        onNavigate={setDate}
        onView={setView}
        views={["month", "week", "day", "agenda"]}
        toolbar
        popup
        eventPropGetter={(event) => ({ style: event.style })}
      />

      {draggedEvent && (
        <DragSaveCancel>
          <Button onClick={handleSaveDrag}>💾 Save Time Change</Button>
          <CancelButton onClick={handleCancelDrag}>❌ Cancel</CancelButton>
        </DragSaveCancel>
      )}

      {/* Modals */}
      <SessionModal 
      isOpen={modalOpen} 
      onClose={() => setModalOpen(false)} 
      onSessionAdded={refetchSessions}
       />
      <GroupSessionModal 
      isOpen={groupModalOpen} 
      onClose={() => {
        setGroupModalOpen(false);
        setEditingSession(null);
      }}
      onSessionAdded={async () => {
        await refetchGroupSessions ();
      }} 
      userId={userId} 
      session={editingSession}
      />
      <ActionModal
        isOpen={actionModalOpen}
        onClose={() => setActionModalOpen(false)}
        event={selectedEvent}
        onDelete={handleDelete}
        onRSVP={handleRSVP}
        onComplete={handleComplete}
        refreshSessions={() => {
          refetchSessions();
          refetchGroupSessions();
        }}
         getStatusColor={getStatusColor}
      />
      <ProfileEditModal
  isOpen={profileEditOpen}
  onClose={() => setProfileEditOpen(false)}
  refreshProfile={async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/users/me`, FormData, {
        headers: { Authorization: `Bearer ${token}` ,
        "Content-Type": "multipart/form-data",
      }
      });
      const user = res.data.user || res.data
      const prefs = res.data.preferences || {subjects: [], studyTimes: [], goals: ""};

      setUserProfile({
        ...user, 
         subjects: prefs.subjects || [],
      studyTimes: prefs.studyTimes || [],
      goals: prefs.goals || ""
      });
    } catch (err) {
      console.error("Failed to refresh profile", err);
    }
  }}
/>


      {/* Tooltip */}
      <Tooltip id="global-tooltip" />
    </Container>
  );
}
