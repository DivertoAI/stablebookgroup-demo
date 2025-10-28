import { NextRequest, NextResponse } from 'next/server';
import { MeetingBooking } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, email, phone, timeSlot } = body;

    // Validate required fields
    if (!name || !company || !email || !timeSlot) {
      return NextResponse.json(
        { error: 'Missing required fields: name, company, email, timeSlot' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create booking object
    const booking: MeetingBooking = {
      name,
      company,
      email,
      phone: phone || '',
      timeSlot,
      timestamp: new Date(),
    };

    // In a real app, this would:
    // 1. Save to database
    // 2. Send calendar invite
    // 3. Send confirmation email
    // 4. Notify sales team
    
    // For demo, just log and return success
    console.log('Meeting Booked:', booking);

    return NextResponse.json({
      success: true,
      message: 'Meeting successfully booked',
      booking: {
        name,
        company,
        email,
        timeSlot,
        confirmationNumber: `SBG-${Date.now()}`,
      },
    });

  } catch (error) {
    console.error('Booking Error:', error);
    return NextResponse.json(
      { error: 'Failed to book meeting' },
      { status: 500 }
    );
  }
}
