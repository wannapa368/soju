import { NextResponse } from 'next/server'
import formidable from 'formidable';
import fs from 'fs/promises';

export async function POST(request) {
  try {
    // Check if this is a multipart form request (file upload)
    const contentType = request.headers.get('content-type') || '';
    
    if (contentType.includes('multipart/form-data')) {
      // Handle file upload
      return handleFileUpload(request);
    } else {
      // Handle regular text message
      const { message } = await request.json()

      // ตรวจสอบ API key
      const apiKey = process.env.OPENAI_API_KEY

      // เรียก OpenAI API
      if (process.env.OPENAI_API_KEY) {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: message }],
            max_tokens: 300,
          }),
        })

        if (!response.ok) {
          const error = await response.json()
          return NextResponse.json({ 
            error: 'OpenAI API Error: ' + (error.error?.message || response.statusText)
          }, { status: response.status })
        }

        const data = await response.json()
        return NextResponse.json({ reply: data.choices[0].message.content })
      }

      return NextResponse.json({ error: 'ไม่รองรับ API provider นี้' }, { status: 400 })
    }
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ 
      error: 'เกิดข้อผิดพลาด: ' + error.message 
    }, { status: 500 })
  }
}

async function handleFileUpload(request) {
  try {
    // For simplicity, we'll just acknowledge the file upload
    // In a production app, you would process the file here
    
    // Get form data
    const formData = await request.formData();
    const file = formData.get('file');
    const message = formData.get('message') || '';
    
    if (!file) {
      return NextResponse.json({ error: 'ไม่พบไฟล์' }, { status: 400 });
    }
    
    // Process the file (in a real app, you would save it or analyze it)
    const fileName = file.name;
    const fileType = file.type;
    
    // For images, we could process them with vision API
    // For other files, we could extract text or just acknowledge them
    
    let reply = `ฉันได้รับไฟล์ "${fileName}" ประเภท ${fileType} แล้ว`;
    
    if (message) {
      reply += `\n\nพร้อมกับข้อความ: "${message}"`;
    }
    
    // If it's an image, we could add special handling
    if (fileType.startsWith('image/')) {
      reply += '\n\nนี่คือรูปภาพที่คุณส่งมา ฉันสามารถเห็นได้ว่ามันเป็นรูปภาพ แต่ในเวอร์ชันทดลองนี้ฉันยังไม่สามารถวิเคราะห์รูปภาพได้';
    }
    
    return NextResponse.json({ 
      reply: reply,
      fileName: fileName,
      fileType: fileType
    });
  } catch (error) {
    console.error('File Upload Error:', error);
    return NextResponse.json({ 
      error: 'เกิดข้อผิดพลาดในการอัปโหลดไฟล์: ' + error.message 
    }, { status: 500 });
  }
}

// Configure the runtime to use nodejs for file system operations
export const runtime = 'nodejs';