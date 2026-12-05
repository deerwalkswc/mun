import { apiRequest } from "./api/client";
import { ApiError } from "./api/errors";
import type {
  CreateRegistrationPayload,
  CreateRegistrationResponse,
  RegistrationFormValues,
} from "./types/registration";

function normalizeOptionalText(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function buildRegistrationPayload(
  values: RegistrationFormValues,
): CreateRegistrationPayload {
  const committeeIds = [
    values.firstChoice,
    values.secondChoice,
    values.thirdChoice,
  ];

  if (new Set(committeeIds).size !== committeeIds.length) {
    throw new ApiError(422, "Committee preferences must be different");
  }

  if (!values.termsAccepted) {
    throw new ApiError(422, "You must agree to the Terms & Conditions");
  }

  if (!values.turnstileToken.trim()) {
    throw new ApiError(400, "Please complete the verification challenge");
  }

  const emergencyContact = values.emergencyContact.replace(/\D/g, "");
  if (emergencyContact.length !== 10) {
    throw new ApiError(
      422,
      "Emergency contact must be a 10-digit phone number",
    );
  }

  return {
    name: values.fullName.trim(),
    email: values.email.trim(),
    contact: values.contact.trim(),
    type: "DELEGATE",
    turnstile_token: values.turnstileToken.trim(),
    details: {
      emergency_contact: emergencyContact,
      grade_level: values.gradeLevel.trim(),
      institution_name: values.institution.trim(),
      previous_experience: values.previousExperience.trim(),
      first_committee_id: values.firstChoice,
      second_committee_id: values.secondChoice,
      third_committee_id: values.thirdChoice,
      dietary_requirements: normalizeOptionalText(values.dietaryRequirements),
      participation_reason: normalizeOptionalText(values.participationReason),
    },
  };
}

export async function createRegistration(
  values: RegistrationFormValues,
): Promise<CreateRegistrationResponse> {
  const payload = buildRegistrationPayload(values);
  return apiRequest<CreateRegistrationResponse>("/registrations/", {
    method: "POST",
    body: payload,
  });
}
