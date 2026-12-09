'use server';

import Event from "@/database/event.model";
import connectDB from "@/lib/mongodb";

export const getSimilarEventsBySlug = async (slug: string) => {
    try {
        await connectDB();

        const event = await Event.findOne({ slug }).select('tags').lean();
        if (!event) return [];

        const similarEvents = await Event.find({
            _id: { $ne: event._id },
            tags: { $in: event.tags },
        }).lean();

        return similarEvents.map(({ _id, ...similarEvent }) => ({
            ...similarEvent,
            _id: _id.toString(),
        }));
    } catch {
        return [];
    }
}