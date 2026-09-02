import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    // Get domain from headers to pass to FormSubmit
    const origin = request.headers.get('origin') || 'https://shahnawaz4518.vercel.app'
    const referer = request.headers.get('referer') || 'https://shahnawaz4518.vercel.app/'

    // Send email using FormSubmit for real-time immediate delivery
    const formSubmitResponse = await fetch("https://formsubmit.co/ajax/shahnawaz6499@gmail.com", {
      method: "POST",
      headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Origin': origin,
          'Referer': referer
      },
      body: JSON.stringify({
          name: name,
          email: email,
          _subject: subject || 'New Contact Form Submission - Portfolio',
          message: message,
      })
    });

    const result = await formSubmitResponse.json();

    if (!formSubmitResponse.ok || result.success === "false") {
      // Forward the exact message from FormSubmit (like the Activation required message)
      return NextResponse.json(
        { error: result.message || 'Failed to send email via FormSubmit' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      message: 'Message sent successfully'
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}