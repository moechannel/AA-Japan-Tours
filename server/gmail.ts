// Gmail integration for sending quote request emails
import { google } from 'googleapis';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-mail',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Gmail not connected');
  }
  return accessToken;
}

async function getUncachableGmailClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.gmail({ version: 'v1', auth: oauth2Client });
}

interface QuoteRequestData {
  name: string;
  email: string;
  dates: string;
  guests: string;
  message?: string;
  location: string;
  numberOfPeople: number;
  hasVehicle: boolean;
  vehicleType: string;
  hasGuide: boolean;
  hasRestaurants: boolean;
  hasTickets: boolean;
  hasVip: boolean;
  hasCulture: boolean;
  cultureExperiences: string[];
  ticketExperiences?: string[];
}

export async function sendQuoteRequestEmail(data: QuoteRequestData): Promise<void> {
  const gmail = await getUncachableGmailClient();

  const services: string[] = [];
  if (data.hasVehicle) services.push(`Private Vehicle (${data.vehicleType})`);
  if (data.hasGuide) services.push("English Speaking Guide");
  if (data.hasRestaurants) services.push("Restaurant Reservations");
  if (data.hasTickets) services.push("Ticket Booking");
  if (data.hasVip) services.push("Special Access / VIP");
  if (data.hasCulture && data.cultureExperiences.length > 0) {
    services.push(`Cultural Experiences: ${data.cultureExperiences.join(", ")}`);
  }
  if (data.ticketExperiences && data.ticketExperiences.length > 0) {
    services.push(`Ticket Experiences: ${data.ticketExperiences.join(", ")}`);
  }

  const emailSubject = `Quote Request from ${data.name} - ${data.location}`;
  const emailBody = `
New Quote Request from AA Japan Tours Website

CUSTOMER INFORMATION:
- Name: ${data.name}
- Email: ${data.email}
- Travel Dates: ${data.dates}
- Number of Guests: ${data.guests}
- Number of People: ${data.numberOfPeople}

TRIP CONFIGURATION:
- Location: ${data.location}
- Services Requested: ${services.length > 0 ? services.join(", ") : "None selected"}

CUSTOMER MESSAGE:
${data.message || "No additional message"}

---
Sent from AA Japan Tours website
  `.trim();

  const rawMessage = createRawMessage(
    'rsv@air-atokyo.com',
    emailSubject,
    emailBody,
    data.email
  );

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: rawMessage
    }
  });
}

interface ReservationData {
  name: string;
  email: string;
  dates: string;
  guests: number;
  message?: string;
  location: string;
  vehicleType: string;
  hasGuide: boolean;
  estimatedTotal: number;
  numberOfPeople: number;
}

export async function sendReservationEmail(data: ReservationData): Promise<void> {
  const gmail = await getUncachableGmailClient();

  const emailSubject = `Reservation Request from ${data.name} - ${data.location} - ${data.dates}`;
  const emailBody = `
New Reservation Request from AA Japan Tours Website

CUSTOMER INFORMATION:
- Name: ${data.name}
- Email: ${data.email}
- Travel Date: ${data.dates}
- Number of Guests: ${data.numberOfPeople}

RESERVATION DETAILS:
- Destination: ${data.location}
- Vehicle: ${data.vehicleType}
- English Guide: ${data.hasGuide ? "Yes" : "No"}
- Estimated Total: $${data.estimatedTotal}/day

SPECIAL REQUESTS:
${data.message || "None"}

---
This reservation request is pending payment confirmation.
Please contact the customer to arrange payment.

Sent from AA Japan Tours website
  `.trim();

  const rawMessage = createRawMessage(
    'rsv@air-atokyo.com',
    emailSubject,
    emailBody,
    data.email
  );

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: rawMessage
    }
  });
}

function createRawMessage(to: string, subject: string, body: string, replyTo: string): string {
  const message = [
    `To: ${to}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${subject}`,
    'Content-Type: text/plain; charset=utf-8',
    '',
    body
  ].join('\r\n');

  return Buffer.from(message).toString('base64url');
}
