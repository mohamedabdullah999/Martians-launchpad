"use client";

import { useActionState, useState } from "react";
import { login } from "@/lib/admin/actions";
import { inputCls } from "@/components/admin/forms";
import { buttonStyles, cn } from "@/components/ui/primitives";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  // Controlled so a failed attempt keeps the username (React resets the form after an action).
  const [username, setUsername] = useState("");
  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Username
        <input
          name="username"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={inputCls}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputCls}
        />
      </label>
      {state && !state.ok && (
        <p role="alert" className="text-sm font-medium text-error">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={cn(buttonStyles.primary, buttonStyles.sizeMd)}
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
