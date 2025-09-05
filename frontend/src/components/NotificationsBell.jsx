// components/NotificationsBell.jsx
import React, { useState } from "react";

import { FiBell } from "react-icons/fi";
import styled from "styled-components";

const BellWrapper = styled.div`
  position: relative;
  cursor: pointer;
`;

const Badge = styled.span`
  position: absolute;
  top: -6px;
  right: -6px;
  background: red;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 50%;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 30px;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 250px;
  max-height: 300px;
  overflow-y: auto;
  z-index: 100;
`;

const NotificationItem = styled.div`
  padding: 10px;
  font-size: 0.9rem;
  background: ${(props) => (props.unread ? "#eef2ff" : "white")};
  cursor: pointer;

  &:hover {
    background: #f9fafb;
  }
`;

export default function NotificationsBell({ notifications, onNotificationClick }) {
  const [open, setOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <BellWrapper onClick={() => setOpen(!open)}>
      <FiBell size={22} />
      {unreadCount > 0 && <Badge>{unreadCount}</Badge>}

      {open && (
        <Dropdown>
          {notifications.length === 0 ? (
            <NotificationItem>No notifications</NotificationItem>
          ) : (
            notifications.map((n) => (
              <NotificationItem
                key={n._id}
                unread={!n.read}
                onClick={() => onNotificationClick(n._id)}
              >
                {n.message}
              </NotificationItem>
            ))
          )}
        </Dropdown>
      )}
    </BellWrapper>
  );
}

