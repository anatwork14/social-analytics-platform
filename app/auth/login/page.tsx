import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">SocialScope</h1>
          <p className="text-muted-foreground">Professional Social Media Analytics</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
