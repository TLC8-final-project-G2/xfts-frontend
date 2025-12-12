import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import type { SignUpRequest } from "@/types/auth";
import { toast } from "react-toastify";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const navigate = useNavigate();

  const usernameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const confirmRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    const password = passwordRef.current?.value || "";
    const confirm = confirmRef.current?.value || "";

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    if (
      usernameRef.current?.value?.trim() &&
      passwordRef.current?.value.trim() &&
      emailRef.current?.value.trim()
    ) {
      const userSignUp: SignUpRequest = {
        username: usernameRef.current.value,
        email: emailRef.current.value,
        password: passwordRef.current?.value,
      };

      try {
        const response = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userSignUp),
        });
        const data = await response.json();
        setError(data.data)
        if (!response.ok) {
       
       
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
    

        toast.success("Account created successfully!", {
          position: "top-right",
          autoClose: 2000,
        });
        navigate("/login");
      } catch (error: any) {
        
        console.log("Fetch error:", error.data);
      }
    }
  };
  return (
    <form
      onSubmit={handleSignUp}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Fill in the form below to create your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Username</FieldLabel>
          <Input
            ref={usernameRef}
            id="name"
            type="text"
            placeholder="johnteyedoku"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            ref={emailRef}
            id="email"
            type="email"
            placeholder="user@gmail.com"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input ref={passwordRef} id="password" type="password" required />
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
          <Input
            ref={confirmRef}
            id="confirm-password"
            type="password"
            required
          />
        </Field>

        {error && <p className="text-sm text-destructive mt-2">{error}</p>}

        <Field>
          <Button type="submit">Create Account</Button>
        </Field>

        <Field>
          <FieldDescription className="px-6 text-center">
            Already have an account? <a href="/login">Sign in</a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
