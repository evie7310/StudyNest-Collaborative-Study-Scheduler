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

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <Card>
        <Header>
          <Title>Join StudyNest 🎉</Title>
          <Subtitle>Create an account to start organizing your studies!</Subtitle>
        </Header>

        <AuthForm mode="register" />

        <FooterText>
          Already have an account?{" "}
          <SwitchAuthButton onClick={() => navigate("/login")}>
            Log in
          </SwitchAuthButton>
        </FooterText>
      </Card>
    </PageWrapper>
  );
}
