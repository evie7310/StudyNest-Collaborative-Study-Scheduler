import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`;

const Input = styled.input`
  padding: 10px 14px;
  font-size: 1rem;
  border-radius: 8px;
  border: 1.5px solid #d1d5db;
  outline: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 6px 2px rgba(79, 70, 229, 0.3);
  }
`;

const SmallHelp = styled.small`
  margin-top: 4px;
  font-size: 0.75rem;
  color: #6b7280;
`;

const SubmitButton = styled.button`
  padding: 12px 0;
  background: linear-gradient(90deg, #6366f1, #4338ca);
  color: white;
  font-weight: 700;
  font-size: 1.1rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 8px 15px rgba(99, 102, 241, 0.3);
  transition: background 0.3s ease, transform 0.2s ease;

  &:hover:not(:disabled) {
    background: linear-gradient(90deg, #4338ca, #6366f1);
    transform: translateY(-2px);
    box-shadow: 0 12px 20px rgba(99, 102, 241, 0.5);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

export default function AuthForm({ mode, onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isLogin = mode === "login";

  const validate = () => {
    if (!form.email.match(/^\S+@\S+\.\S+$/)) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return false;
    }
    if (!isLogin && form.name.trim().length < 2) {
      toast.error("Name must be at least 2 characters.");
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  if (loading) return;
  if (!validate()) return;

  setLoading(true);
  try {
    const endpoint = isLogin ? "login" : "register";
    const response = await axios.post(
      `${process.env.REACT_APP_API_URL}/auth/${endpoint}`,
      form
    );

    const token = response.data.token;
    const user = response.data.user;
    const userId = user?.id || user?._id;
    const userName = user?.name || "";
   // const userRole = user?.role || "Student"; // optional if your API provides it

    if (userId && token) {
      localStorage.setItem("token", token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("userName", userName);
     // localStorage.setItem("userRole", userRole);

      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      if (isLogin) {
        toast.success(`Welcome back, ${userName}!`);
        navigate("/dashboard"); // ✅ redirect to dashboard
      } else {
        toast.success("Registration successful! Let’s set up your profile 🎉");
        navigate("/onboarding"); // ✅ redirect to onboarding
      }
    } else {
      toast.error("User data or token not returned from server.");
    }
  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message || "Something went wrong");
    } else if (error.request) {
      toast.error("Cannot connect to server. Please try again later.");
    } else {
      toast.error("An unexpected error occurred.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <Form onSubmit={handleSubmit} noValidate>
      {!isLogin && (
        <FieldGroup>
          <Label htmlFor="name">Name:</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required={!isLogin}
            autoComplete="name"
            aria-describedby="nameHelp"
          />
          <SmallHelp id="nameHelp">At least 2 characters</SmallHelp>
        </FieldGroup>
      )}
      <FieldGroup>
        <Label htmlFor="email">Email:</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
          aria-describedby="emailHelp"
        />
        <SmallHelp id="emailHelp">Enter a valid email</SmallHelp>
      </FieldGroup>
      <FieldGroup>
        <Label htmlFor="password">Password:</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          required
          autoComplete={isLogin ? "current-password" : "new-password"}
          aria-describedby="passwordHelp"
        />
        <SmallHelp id="passwordHelp">At least 6 characters</SmallHelp>
      </FieldGroup>

      <SubmitButton type="submit" disabled={loading}>
        {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
      </SubmitButton>
    </Form>
  );
}
