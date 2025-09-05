import { Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const LandingContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  text-align: center;
  background: linear-gradient(135deg, #4f46e5, #6d28d9);
  color: white;
  padding: 2rem;
  animation: ${fadeIn} 0.8s ease-out;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
`;

const Tagline = styled.p`
  font-size: 1.25rem;
  max-width: 600px;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.95);
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
`;

const StyledLink = styled(Link)`
  background-color: white;
  color: #4f46e5;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #f3f4f6;
    transform: translateY(-2px);
  }
`;

export default function LandingPage() {
  return (
    <LandingContainer>
      <Title>Welcome to StudyNest</Title>
      <Tagline>
        Organize your studies, track your progress, and connect with others —
        all in one place. Your academic success starts here.
      </Tagline>
      <ButtonGroup>
        <StyledLink to="/login">Login</StyledLink>
        <StyledLink to="/register">Join Now</StyledLink>
      </ButtonGroup>
    </LandingContainer>
  );
}
