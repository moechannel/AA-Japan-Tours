import { sendQuoteRequestEmail } from './server/gmail';

async function testEmail() {
  try {
    await sendQuoteRequestEmail({
      name: "Test User",
      email: "test@example.com",
      dates: "December 15-20, 2024",
      guests: "2 Adults",
      message: "This is a test email to confirm the Gmail integration is working.",
      location: "Tokyo",
      numberOfPeople: 2,
      hasVehicle: true,
      vehicleType: "sedan",
      hasGuide: true,
      hasRestaurants: false,
      hasTickets: false,
      hasVip: false,
      hasCulture: false,
      cultureExperiences: [],
    });
    console.log('✅ Test email sent successfully to rsv@air-atokyo.com');
  } catch (error: any) {
    console.error('❌ Failed to send test email:', error.message);
  }
}

testEmail();
