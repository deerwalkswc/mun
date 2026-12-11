export type RegistrationType = "DELEGATE";

export type DelegateDetailsPayload = {
  emergency_contact: string;
  grade_level: string;
  institution_name: string;
  previous_experience: string;
  first_committee_id: string;
  second_committee_id: string;
  third_committee_id: string;
  dietary_requirements?: string | null;
  participation_reason?: string | null;
};

export type CreateRegistrationPayload = {
  name: string;
  email: string;
  contact: string;
  type: RegistrationType;
  /** Optional; omitted while the Turnstile widget is disabled. */
  turnstile_token?: string;
  details: DelegateDetailsPayload;
};

export type DelegateDetailsResponse = {
  emergency_contact: string;
  grade_level: string;
  institution_name: string;
  previous_experience: string;
  first_committee_id: string;
  second_committee_id: string;
  third_committee_id: string;
  dietary_requirements: string | null;
  participation_reason: string | null;
};

export type CreateRegistrationResponse = {
  id: string;
  name: string;
  email: string;
  contact: string;
  type: RegistrationType;
  details: DelegateDetailsResponse;
};

export type RegistrationFormValues = {
  fullName: string;
  email: string;
  contact: string;
  institution: string;
  gradeLevel: string;
  previousExperience: string;
  firstChoice: string;
  secondChoice: string;
  thirdChoice: string;
  participationReason: string;
  dietaryRequirements: string;
  emergencyContact: string;
  termsAccepted: boolean;
  /** Optional; not required to submit. */
  turnstileToken?: string;
};
