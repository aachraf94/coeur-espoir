"use server";

import { revalidatePath } from "next/cache";
import { donationSchema } from "@/features/donations/schema";
import { pledgeDonation } from "@/features/donations/service";
import { registrationSchema } from "@/features/events/schema";
import { registerToEvent } from "@/features/events/service";
import { runAction, type ActionState } from "@/lib/action";

export async function pledgeDonationAction(_: ActionState, formData: FormData) {
  return runAction(donationSchema, formData, async (input) => {
    await pledgeDonation(input);
    return "Merci ! Votre promesse de don est enregistrée. L'association vous contactera pour la suite.";
  });
}

export async function registerToEventAction(_: ActionState, formData: FormData) {
  return runAction(registrationSchema, formData, async (input) => {
    await registerToEvent(input);
    revalidatePath(`/evenements/${input.eventId}`);
    return "Votre inscription est enregistrée. À bientôt !";
  });
}
