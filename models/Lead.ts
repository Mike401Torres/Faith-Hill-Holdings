import {
  Schema,
  models,
  model,
  type InferSchemaType,
  type Model,
} from "mongoose";

const LeadSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      default: "",
    },
    inquiryType: {
      type: String,
      enum: ["housing", "commercial", "partnership", "general"],
      required: true,
    },
    preferredContactMethod: {
      type: String,
      enum: ["phone", "text", "email"],
      default: "phone",
    },
    timeline: {
      type: String,
      trim: true,
      default: "",
    },
    message: {
      type: String,
      trim: true,
      default: "",
    },
    source: {
      type: String,
      enum: ["website_form", "website_chat", "phone_call"],
      default: "website_form",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "closed"],
      default: "new",
    },
  },
  {
    timestamps: true,
  },
);

export type LeadRecord = InferSchemaType<typeof LeadSchema>;

const Lead =
  (models.Lead as Model<LeadRecord> | undefined) ||
  model<LeadRecord>("Lead", LeadSchema);

export default Lead;
