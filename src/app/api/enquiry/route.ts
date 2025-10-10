import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    // In a real application, you would save this to a database or send an email
    console.log('Enquiry received:', formData);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Enquiry submitted successfully!' 
      }, 
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing enquiry:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to submit enquiry. Please try again.' 
      }, 
      { status: 500 }
    );
  }
}