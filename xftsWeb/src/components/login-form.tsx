import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useNavigate } from "react-router-dom"
import { useRef, useState } from "react"
import type { SignInRequest } from "@/types/auth"
import { toast } from "react-toastify";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const navigate = useNavigate();
   const usernameRef = useRef<HTMLInputElement | null>(null);
   const passwordRef = useRef<HTMLInputElement | null>(null);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameRef.current?.value?.trim() && passwordRef.current?.value.trim()) {
      const userSignIn: SignInRequest = {
        username: usernameRef.current.value,
        password: passwordRef.current.value,
      };

      try {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userSignIn),
        });

        const data = await response.json();
        setError(data.data)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
     

        sessionStorage.setItem("token", data.data.token);
        sessionStorage.setItem("userId", data.data.userId);
        sessionStorage.setItem("username", data.data.username);
        sessionStorage.setItem("email", data.data.email);
        sessionStorage.setItem("role", data.data.role);
        sessionStorage.setItem("userId", data.data.userId);

          toast.success("Login Successful!", {
          position: "top-right",
          autoClose: 2000,
        });
        if(data.data.role === "ADMIN"){
          navigate('/admin-dashboard')
        }
        else{
        navigate("/dashboard")
        };
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }
  };
 

  return (
    <form onSubmit={handleSubmit}  className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Enter your email below to login to your account
          </p>
        </div>
        
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input ref={usernameRef} id="username" type="text" placeholder="john" required />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
          </div>
          <Input ref={passwordRef} id="password" type="password" required />
        </Field>
          {error && <p className="text-sm text-destructive mt-2">{error}</p>}
        <Field>
          <Button type="submit">Login</Button>
        </Field>

        <Field>

          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <a href="/register" className="underline underline-offset-4">
              Sign up
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
