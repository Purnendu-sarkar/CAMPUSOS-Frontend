"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAcceptInvite } from "@/hooks";

const schema = z.object({
  token: z.string().min(32),
  email: z.string().email(),
  name: z.string().min(2),
  password: z.string().min(10),
});
type Values = z.infer<typeof schema>;

export default function AcceptInviteForm() {
  const router = useRouter();
  const [invite, setInvite] = useState({ token: "", email: "" });
  const { mutate, isPending } = useAcceptInvite();
  const { register, handleSubmit, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { token: "", email: "", name: "", password: "" },
  });
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const nextInvite = {
      token: params.get("token") ?? "",
      email: params.get("email") ?? "",
    };
    window.history.replaceState(null, "", window.location.pathname);
    setInvite(nextInvite);
    reset({ ...nextInvite, name: "", password: "" });
  }, [reset]);
  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((values) =>
        mutate(
          { ...values, ...invite },
          { onSuccess: () => router.push("/student") },
        ),
      )}
    >
      <Input
        type="email"
        placeholder="Invitation email"
        readOnly={Boolean(invite.email)}
        {...register("email")}
      />
      <Input placeholder="Full name" {...register("name")} />
      <Input type="password" placeholder="Password" {...register("password")} />
      <Button disabled={isPending} type="submit">
        Accept invitation
      </Button>
    </form>
  );
}
