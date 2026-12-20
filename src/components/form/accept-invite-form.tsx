"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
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
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const email = params.get("email") ?? "";
  const router = useRouter();
  const { mutate, isPending } = useAcceptInvite();
  const { register, handleSubmit } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { token, email, name: "", password: "" },
  });
  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((values) =>
        mutate(values, { onSuccess: () => router.push("/student") }),
      )}
    >
      <Input
        type="email"
        placeholder="Invitation email"
        readOnly={Boolean(email)}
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
