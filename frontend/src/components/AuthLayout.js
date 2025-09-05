// src/components/AuthLayout.js
import styled from "styled-components";

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #4f46e5 0%, #6d28d9 100%);
  padding: 2rem;
`;

export const Card = styled.div`
  background: white;
  padding: 3rem 2.5rem;
  border-radius: 20px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 12px 25px rgba(79, 70, 229, 0.25);
  transition: transform 0.3s ease;
  border: 1px solid #c7d2fe;

  &:hover {
    transform: scale(1.03);
  }
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

export const Title = styled.h1`
  font-size: 2.75rem;
  font-weight: 800;
  color: #4f46e5;
  margin-bottom: 0.5rem;
  letter-spacing: 0.05em;
  line-height: 1.1;
`;

export const Subtitle = styled.p`
  color: #6b7280;
  font-size: 1.1rem;
  margin: 0;
  letter-spacing: 0.03em;
  line-height: 1.5;
`;

export const FooterText = styled.p`
  margin-top: 2rem;
  text-align: center;
  font-size: 0.95rem;
  color: #6b7280;
  letter-spacing: 0.02em;
`;

export const SwitchAuthButton = styled.button`
  background: none;
  border: none;
  color: #4f46e5;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  font-size: 0.95rem;

  &:hover,
  &:focus {
    color: #3730a3;
    outline: none;
  }
`;
