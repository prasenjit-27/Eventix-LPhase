import connectToDatabase from "@/lib/mongodb";
import { NextResponse } from "next/server";

import Event from "@/database/event.model.js";
import { v2 } from "cloudinary";

export async function POST(req) {
  try {
    await connectToDatabase();

    const formData = await req.formData();

    let event;

    try {
      event = Object.fromEntries(formData.entries());
    } catch (e) {
      return NextResponse.json({ message: "Invalid json format" });
    }

    const file = formData.get("image");

    if (!file) {
      return NextResponse.json(
        { message: "Image file is required" },
        { status: 400 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { resource_type: "image", folder: "Eventix" },
          (error, results) => {
            if (error) {
              return reject(error);
            }

            resolve(results);
          },
        )
        .end(buffer);
    });

    event.image = uploadResult.secure_url;

    const createdEvent = await Event.create(event);

    return NextResponse.json({
      message: "Event created successfully",
      event: createdEvent,
    });
  } catch (e) {
    console.log(e);

    return NextResponse.json({
      message: "Event Creation Failed!",
    });
  }
}


export async function GET(){

  try{

    await connectToDatabase();

    const events = await Event.find().sort({createdAt : -1});

    return NextResponse.json({message : "Event fetched Successfully", events})


  }catch(e){

    return NextResponse.json({message : "Event fetched failed", error : e.message}, {status : 500})
  }
}

