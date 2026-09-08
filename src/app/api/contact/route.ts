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

    // Send email using Spring Boot backend
    const backendResponse = await fetch("https://portfolio-backend-kzcg.onrender.com/api/v1/contact", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        subject: subject || 'New Contact Form Submission - Portfolio',
        message: message,
      })
    });

    let result;
    try {
      result = await backendResponse.json();
    } catch (e) {
      result = { message: 'Invalid response from backend server' };
    }

    if (!backendResponse.ok || result.success === false) {
      return NextResponse.json(
        { error: result.message || 'Failed to send message via backend' },
        { status: backendResponse.status || 400 }
      )
    }

    return NextResponse.json({
      message: result.message || 'Message sent successfully'
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}