import { Suspense } from "react";
import EventDetails from "@/components/EventDetails";

const EventsDetailsPage = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => (
  <Suspense fallback={<p>Loading event details...</p>}>
    <EventDetails params={params} />
  </Suspense>
);

export default EventsDetailsPage;
