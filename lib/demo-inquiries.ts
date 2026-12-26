import type { Inquiry } from "./inquiries";

// Fictional presentation data, generated independently of MongoDB.
export function createDemoInquiries(now = new Date()): Inquiry[] {
  const firstNames = [
    "Avery",
    "Jordan",
    "Morgan",
    "Taylor",
    "Casey",
    "Riley",
    "Alex",
    "Jamie",
    "Cameron",
    "Reese",
    "Parker",
    "Quinn",
    "Sam",
    "Drew",
    "Blair",
    "Rowan",
    "Hayden",
    "Skyler",
    "Finley",
    "Emerson",
  ];
  const lastNames = [
    "Bennett",
    "Brooks",
    "Carter",
    "Cole",
    "Davis",
    "Ellis",
    "Foster",
    "Grant",
    "Hayes",
    "James",
    "Kelly",
    "Lane",
    "Mason",
    "Miller",
    "Morgan",
    "Perry",
    "Reed",
    "Reynolds",
    "Scott",
    "Shaw",
    "Stone",
    "Taylor",
    "Walker",
    "Ward",
    "Wells",
  ];
  const types = ["housing", "commercial", "housing", "partnership", "general"];
  const statuses = [
    "new",
    "contacted",
    "new",
    "qualified",
    "contacted",
    "closed",
    "qualified",
  ];
  const sources = ["website_form", "website_chat", "phone_call"];
  const messages: Record<string, string[]> = {
    housing: [
      "Looking for a two-bedroom home near Winslow. Interested in upcoming availability.",
      "Exploring affordable housing in Central Maine with a move planned this spring.",
      "Interested in a one-bedroom rental and information about the application process.",
    ],
    commercial: [
      "Seeking a small storefront for a local retail business. Interested in available lease terms.",
      "Looking for office space for a growing team of four in Central Maine.",
      "Interested in a commercial space suitable for a small studio.",
    ],
    partnership: [
      "Interested in discussing a local property development partnership.",
      "Exploring long-term investment opportunities in Central Maine.",
      "Would like to discuss a community-focused renovation project.",
    ],
    general: [
      "Would like more information about Faith Hill Holdings and current opportunities.",
      "Looking for information about the areas you serve and how to get started.",
      "Please share details about upcoming property opportunities.",
    ],
  };
  const timelines = [
    "Within 30 days",
    "Within 60 days",
    "This spring",
    "Exploring options",
    "Within 90 days",
  ];
  const areas = ["207", "202", "212", "312", "617"];
  return Array.from({ length: 500 }, (_, index) => {
    const personIndex = (index * 37) % 500;
    const firstName = firstNames[personIndex % firstNames.length];
    const lastName = lastNames[Math.floor(personIndex / firstNames.length)];
    const inquiryType = types[index % types.length];
    const number = String(index + 1).padStart(3, "0");
    return {
      id: `demo-${number}`,
      fullName: `${firstName} ${lastName}`,
      // Reserved example.com addresses and fictional 555-0100–0199 numbers.
      phone: `(${areas[Math.floor(index / 100)]}) 555-${String(100 + (index % 100)).padStart(4, "0")}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${number}@example.com`,
      inquiryType,
      preferredContactMethod: ["email", "phone", "text"][index % 3],
      timeline: timelines[(index * 3) % timelines.length],
      message: messages[inquiryType][Math.floor(index / 5) % 3],
      source: sources[index % sources.length],
      status: statuses[index % statuses.length],
      createdAt: new Date(
        now.getTime() - index * 4 * 60 * 60 * 1000,
      ).toISOString(),
    };
  });
}
