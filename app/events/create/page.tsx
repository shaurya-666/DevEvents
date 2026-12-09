import EventForm from "@/components/EventForm";

const CreateEventPage = () => (
  <main className="w-full max-w-3xl">
    <div className="flex flex-col gap-6">
      <h1 className="text-center">Create an Event</h1>
      <p className="text-center text-light-100">
        Share your event with the developer community.
      </p>
      <EventForm />
    </div>
  </main>
);

export default CreateEventPage;
