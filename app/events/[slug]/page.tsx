import { Suspense } from "react";
import EventDetails from "@/components/EventDetails";

const EventDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  return (
    <EventDetails slug={slug} />
  );
};

const EventsDetailsPage = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => (
  <Suspense fallback={<p>Loading event details...</p>}>
    <EventDetailsPage params={params} />
  </Suspense>
);

export default EventsDetailsPage;
