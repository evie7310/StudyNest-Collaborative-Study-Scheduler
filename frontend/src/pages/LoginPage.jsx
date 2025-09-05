import React from "react";
import AuthForm from "../components/AuthForm";
import { useNavigate } from "react-router-dom";
import {
  PageWrapper,
  Card,
  Header,
  Title,
  Subtitle,
  FooterText,
  SwitchAuthButton
} from "../components/AuthLayout";

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <Card>
        <Header>
          <Title>Welcome Back 👋</Title>
          <Subtitle>Log in to access your study planner and group sessions.</Subtitle>
        </Header>

        <AuthForm mode="login" />

        <FooterText>
          Don’t have an account?{" "}
          <SwitchAuthButton onClick={() => navigate("/register")}>
            Sign up
          </SwitchAuthButton>
        </FooterText>
      </Card>
    </PageWrapper>
  );
}
