import {NextRequest, NextResponse} from 'next/server';
import connectDB from '@/lib/mongodb';
import Event from '@/database/event.model';
import {v2 as cloudinary} from 'cloudinary';

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    if (typeof error === 'string') return error;
    if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof error.message === 'string'
    ) {
        return error.message;
    }

    return "Unknown error";
}

function configureCloudinary() {
    const currentConfig = cloudinary.config();
    const config = cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME || currentConfig.cloud_name,
        api_key: process.env.CLOUDINARY_API_KEY || currentConfig.api_key,
        api_secret: process.env.CLOUDINARY_API_SECRET || currentConfig.api_secret,
    });

    if (!config.cloud_name || !config.api_key || !config.api_secret) {
        throw new Error(
            "Cloudinary is not configured. Set CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        configureCloudinary();
        await connectDB();

        const formData = await req.formData();

        let event;

        try {
            event = Object.fromEntries(formData.entries());
        } catch {
            return NextResponse.json({message: "Invalid JSON data format"}, {status: 400});
        }

        const file = formData.get('image') as File;

        if (!file) {
            return NextResponse.json({message: "Image file is required"}, {status: 400});
        }

        let tags = JSON.parse(formData.get('tags') as string);
        let agenda = JSON.parse(formData.get('agenda') as string);

        const arrayBuffer = await file.arrayBuffer();

        const buffer = Buffer.from(arrayBuffer);
       
        const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
            cloudinary.uploader.upload_stream({resource_type: 'image',folder: 'DevEvents'}, (error, result) => {
                if (error) {
                    return reject(error);
                }

                if (!result) {
                    return reject(new Error("Cloudinary returned no upload result"));
                }

                resolve(result);
            }).end(buffer);
        })

        event.image = uploadResult.secure_url;
        
        const createdEvent = await Event.create({...event, tags: tags, agenda: agenda});
        
        return NextResponse.json({message: "Event created successfully", event: createdEvent}, {status: 201});

    } catch (e) {
        console.error(e);
        return NextResponse.json({message: "Event creation failed", error: getErrorMessage(e)},{status: 500});
    }
}

export async function GET(){
    try{
        await connectDB();

        const events = await Event.find().sort({createdAt: -1});

        return NextResponse.json({message: "Events fetched successfully", events}, {status: 200});
    } catch(e){
        return NextResponse.json({message:"Event fetching failed", error: e},{status: 500})
    }
}