import type { ContactEmailPurpose } from "@/constants/contact";

export type ProjectEnquiryPayload = Readonly<Record<string, string>>;

export interface EmailDeliveryService {
  deliverEmail(input: Readonly<{
    recipientPurpose: ContactEmailPurpose;
    replyTo: string | null;
    subject: string;
    textBody: string;
  }>): Promise<void>;
}

export interface ProjectEnquiryDeliveryService {
  submitEnquiry(payload: ProjectEnquiryPayload): Promise<void>;
}

export interface NewsletterDeliveryService {
  subscribe(input: Readonly<{ email: string; consent: true }>): Promise<void>;
}

export interface StoredCareerFile {
  id: string;
  filename: string;
}

export interface SecureCareerFileStorageService {
  storeCareerFile(file: File): Promise<StoredCareerFile>;
}

export interface CareerApplicationPayload {
  fields: Readonly<Record<string, string>>;
  cv: StoredCareerFile | null;
}

export interface CareerApplicationProcessingService {
  submitApplication(application: CareerApplicationPayload): Promise<void>;
}
